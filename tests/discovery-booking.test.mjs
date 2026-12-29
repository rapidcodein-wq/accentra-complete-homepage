import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {book,availability,ready} from '../lib/discovery/server.mjs';
const store=new DatabaseSync(':memory:');
store.exec(readFileSync(new URL('../db/discovery.sql',import.meta.url),'utf8'));
for(const k of ['ZOHO_CLIENT_ID','ZOHO_CLIENT_SECRET','ZOHO_REFRESH_TOKEN','CLOUDFLARE_ACCOUNT_ID','CLOUDFLARE_D1_DATABASE_ID','CLOUDFLARE_D1_API_TOKEN','TURNSTILE_SECRET_KEY'])process.env[k]='test-only';
process.env.DISCOVERY_ORIGIN='https://www.accentraaccounting.com';
let writes=0,uncertain=false,reads=0,refreshes=0,readUnauthorized=false;
globalThis.fetch=async(url,options)=>{
 if(String(url).includes('/d1/')){
  const {sql,params}=JSON.parse(options.body);const statement=store.prepare(sql);
  const result=sql.startsWith('SELECT')?{results:statement.all(...params),meta:{changes:0}}:{results:[],meta:{changes:Number(statement.run(...params).changes)}};
  return Response.json({success:true,result:[{success:true,...result}]});
 }
 if(String(url).includes('siteverify'))return Response.json({success:true,hostname:'www.accentraaccounting.com',action:'discovery'});
 if(String(url).includes('/oauth/')){refreshes++;return Response.json({access_token:'test-only-'+refreshes,api_domain:'https://www.zohoapis.in',expires_in:3600});}
 if(String(url).includes('availableslots')){reads++;if(readUnauthorized){readUnauthorized=false;return Response.json({error:'expired token'},{status:401});}return Response.json({response:{status:'success',returnvalue:{time_zone:'Asia/Kolkata',data:['16:00','16:45']}}});}
 if(String(url).endsWith('/appointment')){writes++;if(uncertain)throw Error('lost response');return Response.json({response:{status:'success',returnvalue:{booking_id:'test-booking',start_time:options.body.get('from_time'),status:'upcoming',service_id:'506947000000027045',staff_id:'506947000000027009',summary_url:'https://accentra.zohobookings.in/#/customer/test'}}});}
 throw Error('Unexpected outbound request');
};
let day=new Date(Date.now()+86400000);while([0,6].includes(day.getUTCDay()))day=new Date(+day+86400000);
const input={name:'Internal test',email:'internal@example.com',firm:'Test',website:'',notes:'',service:'Bookkeeping',zone:'Asia/Kolkata',slot:Date.parse(day.toISOString().slice(0,10)+'T16:00:00+05:30'),key:crypto.randomUUID(),challenge:'test-only'};
test('confirmed retries return the saved result without creating a second appointment',async()=>{
 const first=await book(input,'test');const second=await book(input,'test');assert.equal(first.bookingId,second.bookingId);assert.equal(writes,1);
 await assert.rejects(book({...input,name:'Changed'},'test'),/Request changed/);assert.equal(writes,1);
});
test('ambiguous upstream response prevents duplicate retry and concurrent booking',async()=>{
 uncertain=true;const x={...input,key:crypto.randomUUID(),slot:input.slot+45*60000};
 await assert.rejects(book(x,'test'),/could not verify/);assert.equal(writes,2);
 await assert.rejects(book(x,'test'),/earlier request/);
 await assert.rejects(book({...x,key:crypto.randomUUID()},'test'),/Another booking/);assert.equal(writes,2);
});

test('feature flag and complete configuration are both required',()=>{
 delete process.env.DISCOVERY_ENABLED;
 assert.equal(ready(),false);
 process.env.DISCOVERY_ENABLED='true';
 delete process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
 assert.equal(ready(),false);
 process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY='test-only';
 assert.equal(ready(),true);
 delete process.env.DISCOVERY_ENABLED;
});
test('availability has a separate hourly request limit and reuses cached days',async()=>{
 const now=new Date();const month=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()+1,1)).toISOString().slice(0,7);
 const before=reads;
 await availability(month,'visitor-a');
 const after=reads;
 assert.ok(after>before);
 for(let i=1;i<12;i++)await availability(month,'visitor-a');
 assert.equal(reads,after);
 await assert.rejects(availability(month,'visitor-a'),/Too many requests/);
 await availability(month,'visitor-b');
 assert.equal(reads,after);
});
test('an expired token on an availability GET refreshes once',async()=>{
 store.exec('DELETE FROM discovery_cache');
 const before=refreshes;
 readUnauthorized=true;
 const now=new Date();const month=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()+1,1)).toISOString().slice(0,7);
 await availability(month,'visitor-c');
 assert.equal(readUnauthorized,false);
 assert.equal(refreshes,before+1);
});
