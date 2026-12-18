'use client';
import {useEffect,useRef,useState} from 'react';
import {services} from './data';
import {BookOpen,FileText,Receipt,WalletCards,RefreshCw,ChartNoAxesCombined,ClipboardCheck,Users,Layers,ShieldCheck,Menu,X,ChevronDown} from 'lucide-react';
const serviceIcons: Partial<Record<string, typeof BookOpen>> = {
  'accounting-bookkeeping': BookOpen,
  'senior-accounting': ClipboardCheck,
  'tax-preparation': FileText,
  'accounts-payable': Receipt,
  'accounts-receivable': WalletCards,
  'bank-reconciliations': RefreshCw,
  'financial-reporting': ChartNoAxesCombined,
  'audit-support': ClipboardCheck,
  'offshore-staffing': Users,
  'white-label-accounting': Layers,
};
const link=(slug:string)=>'/services/'+slug;
export default function Header(){const[menu,setMenu]=useState(false);const[mega,setMega]=useState(false);
const menuButton=useRef<HTMLButtonElement>(null);
useEffect(()=>{const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:0.08});document.querySelectorAll('.section-heading,.service-card,.process-grid>div,.article-grid>a').forEach(e=>{e.classList.add('reveal');obs.observe(e)});return()=>obs.disconnect()},[]);

useEffect(()=>{
 if(!menu)return;
 const layout=window.matchMedia('(max-width:1200px)');
 const close=()=>{setMenu(false);setMega(false)};
 const outside=(event:PointerEvent)=>{if(event.target instanceof Element && !event.target.closest('.nav.wrap'))close()};
 const escape=(event:KeyboardEvent)=>{if(event.key==='Escape')menuButton.current?.focus()};
 document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);
 layout.addEventListener('change',close);
 return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);layout.removeEventListener('change',close)};
},[menu]);useEffect(()=>{const f=(e:KeyboardEvent)=>{if(e.key==='Escape'){setMenu(false);setMega(false)}};document.addEventListener('keydown',f);return()=>document.removeEventListener('keydown',f)},[]);return <><aside className="header-banner" aria-label="Tax season support">
  <p>Need an extra hand this tax season?</p>
  <a href="/services/tax-preparation">Explore tax prep support <span aria-hidden="true">→</span></a>
</aside><header><div className="nav wrap"><a href="/" aria-label="Accentra Accounting home"><img className="logo" src="/images/logo.svg" alt="Accentra Accounting"/></a><button ref={menuButton} className="mobile-toggle" aria-controls="main-navigation" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} onClick={()=>{setMenu(!menu);setMega(false)}}>{menu?<X/>:<Menu/>}</button><nav id="main-navigation" className={menu?'open':''} aria-label="Main navigation"><div className="services-disclosure" onPointerEnter={e=>{if(e.pointerType==='mouse' && window.matchMedia('(hover: hover)').matches)setMega(true)}} onPointerLeave={e=>{if(e.pointerType==='mouse' && !e.currentTarget.contains(document.activeElement))setMega(false)}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setMega(false)}}><button className="nav-service" aria-expanded={mega} aria-controls="services-menu" onClick={e=>{if(e.detail && window.matchMedia('(hover: hover) and (pointer: fine)').matches)setMega(true);else setMega(!mega)}}>Services <ChevronDown size={14}/></button>{mega&&<div id="services-menu" className="mega wrap"><div><span className="eyebrow">YOUR EXTENDED TEAM</span><h3>Capacity where<br/>it counts.</h3><p>Explore accounting support built around your workload.</p><a className="textlink" href="/services">View all services</a></div><div className="mega-links">{services.map(s=>{const I=serviceIcons[s.slug] ?? BookOpen;return <a key={s.slug} href={link(s.slug)}><I size={20}/>{s.name}</a>})}</div></div>}</div><a href="/who-we-serve">Who We Serve</a><a href="/how-it-works">How It Works</a><a href="/about">About Us</a><a href="/resources">Resources</a><a href="/contact">Contact Us</a><a className="button" href="/book-a-meeting">Schedule a Consultation</a></nav></div></header></>}
