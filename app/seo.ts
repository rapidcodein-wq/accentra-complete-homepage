import {services,articles} from './data';
import expandedData from './expanded.json';
export const authors = {
  craig: { name: 'Craig P.', role: 'CEO', id: 'craig-p', focus: 'Staffing decisions, outsourcing costs and planning for busy season.' },
  hannah: { name: 'Hannah P.', role: 'Co-founder', id: 'hannah-p', focus: 'Tax workpapers, bookkeeping routines and month-end review.' },
} as const;
export type ExpandedPage={author?:keyof typeof authors;path:string;title:string;description:string;group:string;sections:{title:string;text:string}[];related:string[];headline?:string;seoTitle?:string;cta?:string;kind?:string;status?:string;thumb?:string;thumbAlt?:string;photoCredit?:{name:string;url:string};answer?:string;datePublished?:string;dateModified?:string;noindex?:boolean};
export const expanded=expandedData as ExpandedPage[];
const hostname = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const origin = new URL(process.env.SITE_URL || (hostname ? 'https://' + hostname : 'http://localhost:3000')).origin;
const base:Record<string,{title:string;description:string}>={
'':{title:'Accounting Outsourcing for US CPA Firms',description:'Accentra Accounting supports US CPA firms and bookkeeping practices with accounting, tax preparation, reconciliations and dedicated offshore teams.'},
services:{title:'Accounting Outsourcing Services',description:'Explore nine accounting support services, from bookkeeping and tax preparation to audit support, reporting and dedicated offshore staffing.'},
contact:{title:'Schedule an Accounting Consultation',description:'Discuss your firm’s accounting workload, software and support needs with Accentra Accounting. Submit a consultation request with no assumed commitment.'},
'who-we-serve':{title:'Outsourcing for CPA & Bookkeeping Firms',description:'Back-office accounting support for US CPA firms, accounting practices and bookkeeping businesses. Keep your firm in control of client relationships.'},
'how-it-works':{title:'How Accounting Outsourcing Works',description:'See how Accentra scopes your work, aligns software access, documents review responsibilities and starts an accounting support engagement.'},
about:{title:'About Accentra Accounting',description:'Founded in 2021, Accentra supports accounting firms with clear scope, firm-directed workflows and preparation support behind your client relationships.'},
resources:{title:'Accounting Outsourcing Resources',description:'Read Accentra’s original guides, articles and FAQs on onboarding, monthly close, accounting team access and choosing an outsourcing model.'},
security:{title:'Accounting Data & Confidentiality',description:'Review the confidentiality, access, communication and offboarding questions to agree on before sharing accounting work with Accentra.'},
privacy:{title:'Privacy Policy',description:'How the Accentra website collects and uses consultation form details, with contact and retention information pending business confirmation.'},
terms:{title:'Terms & Conditions',description:'Read the Accentra website terms, including inquiry limitations, engagement agreements, professional responsibilities and content information.'}}
export const allPaths=[...Object.keys(base),...services.map(s=>'services/'+s.slug),...articles.map(a=>'resources/'+a.slug),...expanded.map(p=>p.path)];
export function pageInfo(path:string){const e=expanded.find(e=>e.path===path);if(e)return e;const s=services.find(s=>'services/'+s.slug===path);if(s)return{title:s.full,description:s.desc};const a=articles.find(a=>'resources/'+a.slug===path);if(a)return{title:a.title,description:a.desc};return base[path]||null;}
export function isNoindex(path:string){return ['privacy','terms','do-not-sell-my-info'].includes(path)||!!expanded.find(e=>e.path===path)?.noindex;}
const seoOverrides: Record<string, {title:string;description:string}> = {
  "": {
    "title": "Accounting Outsourcing Services for US CPA Firms | Accentra",
    "description": "Outsource accounting, bookkeeping and tax preparation to Accentra. Flexible offshore support for US CPA firms, with bookkeeping from $12 per hour."
  },
  "services": {
    "title": "CPA Outsourcing Services for US Accounting Firms",
    "description": "Get white-label accounting, bookkeeping, tax preparation, AP/AR and reporting support. Choose project-based or dedicated offshore assistance for your CPA firm."
  },
  "services/tax-preparation": {
    "title": "Tax Preparation Outsourcing for US CPA Firms",
    "description": "Get tax preparation support for Forms 1040, 1065, 1120 and 1120-S. From $18/hour or $65 per straightforward 1040. Your firm reviews and files."
  },
  "services/accounting-bookkeeping": {
    "title": "Outsourced Bookkeeping Services for CPA Firms",
    "description": "Outsource client bookkeeping, bank reconciliations, AP/AR and month-end close to Accentra. White-label support for US CPA firms from $12/hour."
  },
  "services/offshore-staffing": {
    "title": "Offshore Accounting Staff for US CPA Firms",
    "description": "Add dedicated offshore bookkeepers, accountants and tax preparers to your US CPA firm. Work in your existing software with agreed review standards."
  },
  "services/white-label-accounting": {
    "title": "White-Label Accounting Services for CPA Firms",
    "description": "Get behind-the-scenes accounting support for your CPA firm, including bookkeeping, reporting and reconciliations. Keep your client relationships and review."
  },
  "services/hire-dedicated-tax-preparer": {
    "title": "Hire a Dedicated Offshore Tax Preparer for CPA Firms",
    "description": "Add tax preparation capacity for busy season. Work with an offshore preparer in your existing software and retain final review and filing control."
  },
  "blogs/outsourcing-tax-preparation-in-us": {
    "title": "Tax Preparation Outsourcing for CPA Firms: How It Works",
    "description": "See how US CPA firms can outsource tax preparation, organize a pilot batch and review completed workpapers before expanding capacity for busy season."
  }
};
export function metadataFor(path:string){const i=pageInfo(path);if(!i)return{};const url=origin+(path?'/'+path:'/');const page=expanded.find(p=>p.path===path);const override=seoOverrides[path];const title=override?.title||page?.seoTitle||i.title;const description=override?.description||i.description;const socialTitle=title.endsWith(' | Accentra')?title:title+' | Accentra Accounting';const thumb=page?.thumb;const image=origin+(thumb||'/images/office.webp');return{title,description,alternates:{canonical:url},robots:{index:!isNoindex(path),follow:true},openGraph:{title:socialTitle,description,url,type:path.startsWith('blogs/')?'article':'website',siteName:'Accentra Accounting',locale:'en_US',images:[{url:image,width:thumb?960:1200,height:thumb?540:800,alt:thumb?(page?.thumbAlt||i.title):'Illustrative office workspace'}]},twitter:{card:'summary_large_image',title:socialTitle,description,images:[image]}};}
export function breadcrumbs(path:string){const i=pageInfo(path);const parent=path.startsWith('services/')?'services':path.startsWith('blogs/')?'blogs':path.startsWith('resources/')?'resources':null;return[{name:'Home',url:'/'},...(parent?[{name:pageInfo(parent)!.title,url:'/'+parent}]:[]),...(path?[{name:i?.title||path,url:'/'+path}]:[])];}
function personSchema(key: keyof typeof authors) {
  const person = authors[key];
  const url = origin + '/about#' + person.id;
  return { '@type': 'Person', '@id': url, url, name: person.name, jobTitle: person.role, worksFor: { '@id': origin + '/#organization' } };
}
export function jsonLdFor(path:string){const i=pageInfo(path)!;const post=expanded.find(p=>p.path===path);const url=origin+(path?'/'+path:'/');const baseSchema={'@context':'https://schema.org','@graph':[{'@type':'Organization','@id':origin+'/#organization',name:'Accentra Accounting',foundingDate:'2021',url:origin,logo:origin+'/images/logo.svg',sameAs:['https://www.facebook.com/people/Accentra-Accounting/61597045123707/','https://www.instagram.com/accentra_accounting/']},{'@type':'WebSite','@id':origin+'/#website',name:'Accentra Accounting',url:origin,publisher:{'@id':origin+'/#organization'}},{'@type':'WebPage','@id':url+'#webpage',url,name:i.title,description:i.description,isPartOf:{'@id':origin+'/#website'}},{'@type':'BreadcrumbList',itemListElement:breadcrumbs(path).map((b,n)=>({'@type':'ListItem',position:n+1,name:b.name,item:origin+b.url}))}] as object[]};
if(path.startsWith('services/')&&!isNoindex(path))baseSchema['@graph'].push({'@type':'Service',name:i.title,description:i.description,url,provider:{'@id':origin+'/#organization'},areaServed:{'@type':'Country',name:'United States'}});
if((path.startsWith('blogs/')||articles.some(a=>'resources/'+a.slug===path))&&!isNoindex(path))baseSchema['@graph'].push({'@type':'BlogPosting',...(post?.datePublished&&{datePublished:post.datePublished}),...(post?.dateModified&&{dateModified:post.dateModified}),inLanguage:'en-US',image:origin+(post?.thumb||'/images/office.webp'),headline:i.title,description:i.description,mainEntityOfPage:url,author:post?.author?personSchema(post.author):{'@type':'Organization',name:'Accentra Accounting',url:origin+'/about'},publisher:{'@id':origin+'/#organization'}});
if(path==='about')baseSchema['@graph'].push(personSchema('craig'),personSchema('hannah'));
return JSON.stringify(baseSchema).replace(/</g,'\\u003c');}
