import { createCipheriv,createDecipheriv,hkdfSync,randomBytes } from 'node:crypto';
function key(secret,id){
 return hkdfSync('sha256',secret,id,'accentra-zoho-bookings-v1',32);
}
export function seal(value,secret,id){
 const iv=randomBytes(12);
 const cipher=createCipheriv('aes-256-gcm',key(secret,id),iv);
 const data=Buffer.concat([cipher.update(value,'utf8'),cipher.final()]);
 return Buffer.concat([iv,cipher.getAuthTag(),data]).toString('base64url');
}
export function unseal(value,secret,id){
 const data=Buffer.from(value,'base64url');
 const decipher=createDecipheriv('aes-256-gcm',key(secret,id),data.subarray(0,12));
 decipher.setAuthTag(data.subarray(12,28));
 return Buffer.concat([decipher.update(data.subarray(28)),decipher.final()]).toString('utf8');
}
