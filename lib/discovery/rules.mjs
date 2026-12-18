export const MINUTE=60000, DAY=86400000, IST=19800000;
export const services=['Tax Preparation','Bookkeeping','Accounting Support','Dedicated Accountant','Dedicated Tax Preparer','AP/AR Support','Other'];
export function eligible(t,now=Date.now()) {
 const d=new Date(t+IST), wall=d.getUTCHours()*60+d.getUTCMinutes();
 return Number.isSafeInteger(t)&&t%MINUTE===0&&t>=now+120*MINUTE&&t<=now+60*DAY&&d.getUTCDay()>0&&d.getUTCDay()<6&&wall>=900&&wall+30<=1439;
}
export function indiaDate(t){return new Date(t+IST).toISOString().slice(0,10)}
export function apiDate(date){const [y,m,d]=date.split('-'); return `${d}-${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Number(m)-1]}-${y}`}
export function parseSlots(date,value,now=Date.now()) {
 if(value==='Slots Not Available')return [];
 if(!Array.isArray(value))throw Error('Unexpected availability response');
 return [...new Set(value.map(s=>{
  if(typeof s!=='string')throw Error('Unexpected slot');
  const m=s.match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
  if(!m)throw Error('Unexpected slot');
  let h=Number(m[1]); const min=Number(m[2]);
  if(min>59||h>23||(m[3]&&(h<1||h>12)))throw Error('Invalid slot');
  if(m[3])h=h%12+(m[3].toUpperCase()==='PM'?12:0);
  return Date.parse(`${date}T${String(h).padStart(2,'0')}:${m[2]}:00+05:30`);
 }).filter(t=>eligible(t,now)))].sort((a,b)=>a-b);
}
export function validate(input){
 const x={}; for(const [k,max] of [['name',100],['email',254],['firm',150],['website',500],['notes',1000],['service',80]]){
  if(typeof input[k]!=='string'||input[k].length>max)throw Error('Invalid details'); x[k]=input[k].trim();
 }
 if(!x.name||!x.firm||!/^\S+@[^\s@]+\.[^\s@]+$/.test(x.email)||!services.includes(x.service))throw Error('Invalid details');
 if(x.website){const u=new URL(/^https?:\/\//i.test(x.website)?x.website:'https://'+x.website);if(!['https:','http:'].includes(u.protocol)||!u.hostname.includes('.')||u.username||u.password)throw Error('Invalid website')}
 if(!eligible(input.slot))throw Error('Invalid meeting time');
 if(typeof input.zone!=='string'||input.zone.length>100)throw Error('Invalid time zone');
 new Intl.DateTimeFormat('en-US',{timeZone:input.zone});
 if(typeof input.key!=='string'||! /^[a-f0-9-]{36}$/i.test(input.key))throw Error('Invalid request');
 return {...x,email:x.email.toLowerCase(),slot:input.slot,zone:input.zone,key:input.key};
}
export function safeZohoLink(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&(/(^|\.)zohobookings\.(in|com)$/.test(u.hostname)||/(^|\.)zoho\.(in|com)$/.test(u.hostname))?u.href:null}catch{return null}}
