import test from 'node:test';
import assert from 'node:assert/strict';
import {eligible,parseSlots,safeZohoLink,MINUTE,DAY} from '../lib/discovery/rules.mjs';
const now=Date.parse('2026-12-18T08:00:00Z');
test('notice, horizon and business boundaries',()=>{
 assert.equal(eligible(Date.parse('2026-12-18T15:00:00+05:30'),now),false);
 assert.equal(eligible(Date.parse('2026-12-18T15:30:00+05:30'),now),true);
 assert.equal(eligible(Date.parse('2026-12-18T23:29:00+05:30'),now),true);
 assert.equal(eligible(Date.parse('2026-12-18T23:30:00+05:30'),now),false);
 assert.equal(eligible(Date.parse('2026-12-19T16:00:00+05:30'),now),false);
 assert.equal(eligible(now+61*DAY,now),false);
});
test('Zoho formats normalize to UTC and reject malformed slots',()=>{
 const slots=parseSlots('2026-12-18',['16:00','04:00 PM','11:15 PM','11:30 PM'],now);
 assert.deepEqual(slots,[Date.parse('2026-12-18T16:00:00+05:30'),Date.parse('2026-12-18T23:15:00+05:30')]);
 assert.deepEqual(parseSlots('2026-12-18','Slots Not Available',now),[]);
 assert.throws(()=>parseSlots('2026-12-18',['27:99'],now));
});
test('US DST conversion uses IANA rules',()=>{
 for(const [zone,winter,summer] of [['America/New_York','04:30','05:30'],['America/Chicago','03:30','04:30'],['America/Denver','02:30','03:30'],['America/Los_Angeles','01:30','02:30']]){
 const f=new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 assert.equal(f.format(Date.parse('2027-01-15T15:00:00+05:30')),winter);
 assert.equal(f.format(Date.parse('2027-07-15T15:00:00+05:30')),summer);
 }
});
test('customer management links cannot escape Zoho',()=>{
 assert.ok(safeZohoLink('https://accentra.zohobookings.in/#/customer/example'));
 for(const value of ['javascript:alert(1)','https://evil.com','https://zoho.in.evil.com','https://user:pass@zoho.in'])assert.equal(safeZohoLink(value),null);
});
import {seal,unseal} from '../lib/discovery/vault.mjs';
test('private grant storage binds ciphertext to the same Zoho client',()=>{
 const value=seal('private-example','secret','client');
 assert.equal(unseal(value,'secret','client'),'private-example');
 assert.throws(()=>unseal(value,'secret','other'));
 assert.throws(()=>unseal(value,'incorrect','client'));
});
