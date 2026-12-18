import {seal} from '../../../../lib/discovery/vault.mjs';
export const dynamic='force-dynamic';
const host='accentra-partners-vercel-git-feat-zoho-discov-0cde13-rapid-code.vercel.app';
function allowed(req:Request){
 return process.env.VERCEL_ENV==='preview' && process.env.VERCEL_GIT_COMMIT_REF==='feat/zoho-discovery-booking' && req.headers.get('host')===host;
}
function html(body:string){
 return new Response('<!doctype html><title>Accentra private setup</title><h1>Accentra Bookings setup</h1>'+body,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private,no-store','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",'X-Robots-Tag':'noindex'}});
}
export function GET(req:Request){
 if(!allowed(req))return new Response(null,{status:404});
 return html('<form method="post" autocomplete="off"><label>One-time Zoho grant <input name="grant" type="password" required maxlength="512"></label><button>Exchange grant</button></form>');
}
export async function POST(req:Request){
 const id=process.env.ZOHO_CLIENT_ID,secret=process.env.ZOHO_CLIENT_SECRET;
 if(!allowed(req)||req.headers.get('origin')!=='https://'+host||!id||!secret)return new Response(null,{status:403});
 try{
  const code=String((await req.formData()).get('grant'));
  if(!/^1000\.[A-Za-z0-9._-]{15,500}$/.test(code))return html('Invalid grant format.');
  const r=await fetch('https://accounts.zoho.in/oauth/v2/token',{method:'POST',redirect:'error',cache:'no-store',body:new URLSearchParams({grant_type:'authorization_code',code,client_id:id,client_secret:secret}),signal:AbortSignal.timeout(12000)});
  const d=await r.json() as {refresh_token?:string,access_token?:string,api_domain?:string};
  if(!r.ok||!d.refresh_token||!d.access_token||d.api_domain!=='https://www.zohoapis.in')return html('Exchange declined.');
  const envelope=seal(d.refresh_token,secret,id);
  return html('<label>Encrypted Vercel value <input readonly id="sealed" value="'+envelope+'"></label>');
 }catch{return html('Unable to complete exchange.')}
}
