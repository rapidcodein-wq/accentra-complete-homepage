import {availability,ready} from '../../../../lib/discovery/server.mjs';
export const dynamic='force-dynamic';
const headers={'Cache-Control':'no-store'};
export async function GET(request:Request){
 if(!ready())return Response.json({error:'Online booking is being connected. Please contact us to arrange a call.'},{status:503,headers});
 try{const month=new URL(request.url).searchParams.get('month')||'';return Response.json({...await availability(month,request.headers.get('x-vercel-forwarded-for')||'unknown'),siteKey:process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY},{headers})}
 catch(e){if(e instanceof Error&&e.message.startsWith('Too many requests'))return Response.json({error:'Too many calendar requests. Please try again later.'},{status:429,headers});return Response.json({error:'We couldn’t load Zoho availability. Please try again shortly.'},{status:503,headers})}
}
