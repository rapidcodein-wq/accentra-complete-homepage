import {availability,ready} from '../../../../lib/discovery/server.mjs';
export const dynamic='force-dynamic';
export async function GET(request:Request){
 if(!ready())return Response.json({error:'Online booking is being connected. Please contact us to arrange a call.'},{status:503});
 try{const month=new URL(request.url).searchParams.get('month')||'';return Response.json({...await availability(month),siteKey:process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY},{headers:{'Cache-Control':'no-store'}})}
 catch{return Response.json({error:'We couldn’t load Zoho availability. Please try again shortly.'},{status:503})}
}
