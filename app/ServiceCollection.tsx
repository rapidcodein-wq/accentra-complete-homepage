import { ArrowUpRight } from 'lucide-react';
import { services } from './data';

const collections = [
  { title: 'Keep the books current', photo: 'editorial/home-books', services: ['accounting-bookkeeping','accounts-payable','accounts-receivable','bank-reconciliations'] },
  { title: 'Get ready for review', photo: 'editorial/home-review', services: ['tax-preparation','financial-reporting','audit-support'] },
  { title: 'Extend your team', photo: 'editorial/home-staff', services: ['offshore-staffing','white-label-accounting'] },
];

export default function ServiceCollection(){
  return <div className="service-collection">{collections.map(group=>
    <section key={group.title} className="workload-panel">
      <div className="workload-cover"><img src={'/images/'+group.photo+'.webp'} alt="" loading="lazy" width="480" height="300"/><h3>{group.title}</h3></div>
      <div className="workload-links">{group.services.map(slug=>{
        const service=services.find(s=>s.slug===slug)!;
        return <a key={slug} href={'/services/'+slug}><span>{service.name}</span><ArrowUpRight size={18} aria-hidden="true"/></a>
      })}</div>
    </section>
  )}</div>
}

export function PilotNote(){
  return <aside className="pilot-note"><div><span className="eyebrow">WHY ACCENTRA</span><h3>Start with one client file.</h3><p>Give us your close checklist and a prior file your reviewer approved. We’ll prepare the work, flag open questions, and hand it back to your firm for signoff. You decide what to hand over next.</p></div><a href="/blogs/bookkeeping-outsourcing-pilot">See how a pilot works <ArrowUpRight size={18} aria-hidden="true"/></a></aside>
}
