import {book,ready} from '../../../../lib/discovery/server.mjs';
export const dynamic='force-dynamic';
export async function POST(request:Request){
 if(!ready())return Response.json({error:'Online booking is being connected. Please contact us to arrange a call.'},{status:503});
 if(request.headers.get('origin')!==process.env.DISCOVERY_ORIGIN)return Response.json({error:'Invalid origin'},{status:403});
 if(!request.headers.get('content-type')?.startsWith('application/json'))return Response.json({error:'Invalid request'},{status:400});
 const body=await request.text();if(body.length>12000)return Response.json({error:'Request too large'},{status:413});
 try{const value=await book(JSON.parse(body),request.headers.get('x-vercel-forwarded-for')||'unknown');return Response.json(value,{headers:{'Cache-Control':'no-store'}})}
 catch(e){const message=e instanceof Error?e.message:'';const safe=/^(This time|Another booking|Too many|Please complete|Your earlier|Request changed|We could not verify)/.test(message)?message:'We couldn’t complete your booking. Check your details and try again shortly.';return Response.json({error:safe},{status:409,headers:{'Cache-Control':'no-store'}})}
}
