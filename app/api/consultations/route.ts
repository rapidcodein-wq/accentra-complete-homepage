import { saveConsultation } from '@/db/save-consultation';
import { z } from 'zod';
import { after } from 'next/server';
import { allPaths } from '../../seo';
import { services } from '../../data';
export const runtime = 'nodejs';
const schema=z.object({
 source: z.object({page:z.string().max(160),popup:z.boolean()}).optional().catch(undefined),
 name:z.string().trim().min(2).max(120),email:z.string().trim().email().max(200),firm:z.string().trim().min(1).max(200),service:z.string().refine(v=>[...services.map(s=>s.name),'Let’s explore the options'].includes(v)),message:z.string().max(3000).default(''),consent:z.literal(true),website:z.string().max(0).optional()});
async function notifyConsultation(id: string, webhook: string) {
  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: 'consultation.received', id }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) console.error('Consultation alert returned status', response.status);
  } catch {
    console.error('Consultation alert delivery failed.');
  }
}
export async function POST(req:Request){
 const requestUrl = new URL(req.url);
 const host = req.headers.get('host');
 const expectedOrigin = host ? "https://" + host : requestUrl.origin;
 const origin = req.headers.get('origin');
 if(origin !== expectedOrigin && (process.env.VERCEL || origin !== requestUrl.origin))return Response.json({error:'Invalid origin.'},{status:403});
 if(!req.headers.get('content-type')?.includes('application/json'))return Response.json({error:'Expected a JSON request.'},{status:415});
 try{
 const raw=await req.text(); if(raw.length>12000)return Response.json({error:'Message too long.'},{status:413});
 let input;try{input=JSON.parse(raw)}catch{return Response.json({error:'Invalid request.'},{status:400})}
 const parsed=schema.safeParse(input);if(!parsed.success)return Response.json({error:'Please check the required fields.'},{status:400});
 const {name,email,firm,service,message}=parsed.data;
 const id=crypto.randomUUID();
 const saved=await saveConsultation({id,name,email:email.toLowerCase(),firm,service,message});
 if(!saved)return Response.json({error:'You’ve already sent several requests. Please try again later.'},{status:429});
 // Only count a confirmed save. Never log form fields, full URLs or arbitrary paths.
 const source = parsed.data.source;
 const page = allPaths.find(path => '/' + path === source?.page);
 console.info(JSON.stringify({event:'consultation_saved', page:page === undefined ? 'unknown' : '/' + page, popup:source?.popup === true}));
 const webhook = process.env.CONSULTATION_ALERT_WEBHOOK_URL;
 if (webhook) after(() => notifyConsultation(id, webhook));
 return Response.json({id},{status:201,headers:{'Cache-Control':'no-store'}});
 }catch{return Response.json({error:'We couldn’t save your request. Please try again.'},{status:503})}
}
