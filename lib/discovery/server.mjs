import {unseal} from './vault.mjs';
import {createHash,createHmac} from 'node:crypto';
import {eligible,indiaDate,apiDate,parseSlots,validate,safeZohoLink,DAY,IST} from './rules.mjs';
const env=k=>{const v=process.env[k];if(!v)throw Error('Booking configuration incomplete');return v};
const hash=s=>createHash('sha256').update(s).digest('hex');
export function ready(){return process.env.DISCOVERY_ENABLED==='true'&&!!(process.env.ZOHO_SEALED_REFRESH||process.env.ZOHO_REFRESH_TOKEN)&&['ZOHO_CLIENT_ID','ZOHO_CLIENT_SECRET','CLOUDFLARE_ACCOUNT_ID','CLOUDFLARE_D1_DATABASE_ID','CLOUDFLARE_D1_API_TOKEN','TURNSTILE_SECRET_KEY','NEXT_PUBLIC_TURNSTILE_SITE_KEY','DISCOVERY_ORIGIN'].every(k=>!!process.env[k])}
export async function db(sql,params=[]){
 const r=await fetch(`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(env('CLOUDFLARE_ACCOUNT_ID'))}/d1/database/${encodeURIComponent(env('CLOUDFLARE_D1_DATABASE_ID'))}/query`,{method:'POST',headers:{Authorization:`Bearer ${env('CLOUDFLARE_D1_API_TOKEN')}`,'Content-Type':'application/json'},body:JSON.stringify({sql,params}),signal:AbortSignal.timeout(10000)});
 const d=await r.json();if(!r.ok||!d.success||!d.result?.[0]?.success)throw Error('Booking storage unavailable');return d.result[0];
}
let token,expires=0,refresh;
async function access(){
 if(token&&Date.now()<expires)return token;
 if(!refresh)refresh=(async()=>{
 const r=await fetch('https://accounts.zoho.in/oauth/v2/token',{method:'POST',body:new URLSearchParams({grant_type:'refresh_token',client_id:env('ZOHO_CLIENT_ID'),client_secret:env('ZOHO_CLIENT_SECRET'),refresh_token:process.env.ZOHO_SEALED_REFRESH?unseal(env('ZOHO_SEALED_REFRESH'),env('ZOHO_CLIENT_SECRET'),env('ZOHO_CLIENT_ID')):env('ZOHO_REFRESH_TOKEN')}),signal:AbortSignal.timeout(10000)});
 const d=await r.json();if(!r.ok||!d.access_token||d.api_domain!=='https://www.zohoapis.in')throw Error('Zoho authorization unavailable');token=d.access_token;expires=Date.now()+(Number(d.expires_in||3600)-120)*1000;return token;
 })().finally(()=>{refresh=undefined});return refresh;
}
const service='506947000000027045',host='506947000000027009';
async function reserveBudget(){
 const day=indiaDate(Date.now()),configured=Number(process.env.ZOHO_DAILY_API_BUDGET||200);
 if(!Number.isSafeInteger(configured)||configured<1||configured>3000)throw Error('Invalid booking API budget');
 const limit=configured;
 const r=await db('INSERT INTO discovery_budget(day,calls) VALUES (?,1) ON CONFLICT(day) DO UPDATE SET calls=calls+1 WHERE calls < ?',[day,limit]);if(r.meta.changes!==1)throw Error('Scheduling is temporarily busy');
}
async function zoho(path,params,write=false,retryRead=true){
 const a=await access();await reserveBudget();
 const body=new FormData();for(const [k,v] of Object.entries(params))body.set(k,String(v));
 const r=await fetch('https://www.zohoapis.in/bookings/v1/json/'+path+(write?'':'?'+new URLSearchParams(params)),{method:write?'POST':'GET',headers:{Authorization:'Zoho-oauthtoken '+a},...(write?{body}:{}),signal:AbortSignal.timeout(15000),cache:'no-store'});
 if(r.status===401){
  if(token===a){token=undefined;expires=0}
  // A read can be retried once with a refreshed token; a booking POST must never be replayed.
  if(!write&&retryRead)return zoho(path,params,false,false);
 }
 const d=await r.json();if(!r.ok||d.response?.status!=='success')throw Error('Zoho did not confirm the request');return d.response.returnvalue;
}
async function queryDay(date,fresh=false){
 if(!fresh){const r=await db('SELECT slots FROM discovery_cache WHERE date=? AND expires>?',[date,Date.now()]);if(r.results[0])return JSON.parse(r.results[0].slots).filter(t=>eligible(t));}
 const r=await zoho('availableslots',{service_id:service,staff_id:host,selected_date:apiDate(date),additional_fields:JSON.stringify({timezone:'Asia/Kolkata'})});
 if(!['Asia/Kolkata','Asia/Calcutta'].includes(r.time_zone))throw Error('Unexpected availability time zone');
 const slots=parseSlots(date,r.data);
 await db('INSERT INTO discovery_cache(date,slots,expires) VALUES(?,?,?) ON CONFLICT(date) DO UPDATE SET slots=excluded.slots,expires=excluded.expires',[date,JSON.stringify(slots),Date.now()+300000]);return slots;
}
const reads=new Map();
async function daily(date,fresh=false){
 if(fresh)return queryDay(date,true);
 if(!reads.has(date))reads.set(date,queryDay(date).finally(()=>reads.delete(date)));
 return reads.get(date);
}
async function throttle(scope,ip,limit){
 const bucket=Math.floor(Date.now()/3600000);
 const actor=createHmac('sha256',env('ZOHO_CLIENT_SECRET')).update(String(ip||'unknown')).digest('hex');
 const r=await db('INSERT INTO discovery_rate_windows(scope,bucket,actor,count) VALUES(?,?,?,1) ON CONFLICT(scope,bucket,actor) DO UPDATE SET count=count+1 WHERE count < ?',[scope,bucket,actor,limit]);
 if(r.meta.changes!==1)throw Error('Too many requests. Please try later.');
}
export async function availability(month,ip='unknown'){
 await throttle('availability',ip,12);
 if(!/^\d{4}-\d{2}$/.test(month))throw Error('Invalid month');
 const start=Date.parse(month+'-01T00:00:00Z');if(!Number.isFinite(start)||new Date(start).toISOString().slice(0,7)!==month)throw Error('Invalid month');
 const now=Date.now();if(start>now+62*DAY||start<now-32*DAY)throw Error('Month outside booking period');
 const dates=[]; // Include adjacent India dates for visitor time-zone rollover.
 for(let t=start-DAY;t<new Date(start).setUTCMonth(new Date(start).getUTCMonth()+1)+DAY;t+=DAY){const d=new Date(t);if(d.getUTCDay()>0&&d.getUTCDay()<6&&t+DAY>now&&t-IST<now+60*DAY)dates.push(d.toISOString().slice(0,10));}
 const slots=[];let i=0;
 await Promise.all(Array.from({length:3},async()=>{while(i<dates.length){const date=dates[i++];slots.push(...await daily(date));}}));
 return {slots:[...new Set(slots)].sort((a,b)=>a-b)};
}
export async function book(raw,ip){
 const x=validate(raw),origin=new URL(env('DISCOVERY_ORIGIN'));
 if(typeof raw.challenge!=='string'||raw.challenge.length>4096)throw Error('Please complete verification');
 const verification=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:env('TURNSTILE_SECRET_KEY'),response:raw.challenge}),signal:AbortSignal.timeout(10000)});
 const proof=await verification.json();if(!proof.success||proof.hostname!==origin.hostname||proof.action!=='discovery')throw Error('Please complete verification');
 await throttle('booking',ip,8);
 const fingerprint=hash(JSON.stringify({...x,key:undefined}));
 const prior=await db('SELECT fingerprint,status,response FROM discovery_requests WHERE id=?',[x.key]);
 if(prior.results[0]){const p=prior.results[0];if(p.fingerprint!==fingerprint)throw Error('Request changed. Choose the time again.');if(p.status==='confirmed')return JSON.parse(p.response);throw Error('Your earlier request is being checked. Please check your email before trying again.');}
 const lock=await db('INSERT OR IGNORE INTO discovery_host_lock(host,request_id) VALUES(?,?)',[host,x.key]);if(lock.meta.changes!==1)throw Error('Another booking is being checked. Please try shortly.');
 let sent=false;
 try{
 await db('INSERT INTO discovery_requests(id,fingerprint,slot,status,created_at) VALUES(?,?,?,?,?)',[x.key,fingerprint,x.slot,'checking',Date.now()]);
 if(!(await daily(indiaDate(x.slot),true)).includes(x.slot))throw Error('This time was just taken. Please choose another.');
 const d=new Date(x.slot+IST).toISOString();
 // Mark uncertain before making the non-idempotent upstream request. A timeout must not be replayed.
 await db('UPDATE discovery_requests SET status=? WHERE id=?',['uncertain',x.key]);sent=true;
 const r=await zoho('appointment',{service_id:service,staff_id:host,from_time:apiDate(d.slice(0,10))+' '+d.slice(11,19),timezone:'Asia/Kolkata',customer_details:JSON.stringify({name:x.name,email:x.email}),additional_fields:JSON.stringify({'Firm name':x.firm,'Company website':x.website,'Service required':x.service,'Additional information':x.notes}),notes:x.notes},true);
 if(!r.booking_id||r.status!=='upcoming'||String(r.service_id)!==service||String(r.staff_id)!==host||r.start_time!==apiDate(d.slice(0,10))+' '+d.slice(11,19))throw Error('Booking needs verification');
 const summaryUrl=safeZohoLink(r.summary_url);if(!summaryUrl)throw Error('Booking management link needs verification');
 const result={bookingId:r.booking_id,summaryUrl,start:x.slot,name:x.name,zone:x.zone};
 await db('UPDATE discovery_requests SET status=?,response=? WHERE id=?',['confirmed',JSON.stringify(result),x.key]);
 await db('DELETE FROM discovery_cache WHERE date=?',[indiaDate(x.slot)]);
 await db('DELETE FROM discovery_host_lock WHERE host=? AND request_id=?',[host,x.key]);return result;
 }catch(e){
 if(!sent){await db('DELETE FROM discovery_requests WHERE id=?',[x.key]);await db('DELETE FROM discovery_host_lock WHERE host=? AND request_id=?',[host,x.key]);}
 throw Error(sent?'We could not verify the final booking status. Please check your confirmation email or contact us before booking again.':e.message);
 }
}
