import styles from './ArticleHero.module.css';
import type { ExpandedPage } from './seo';
import TaxStaffingCalculator from './TaxStaffingCalculator';
import PageVisual from './PageVisual';
import BlogIndex from './BlogIndex';
import {authors,expanded,pageInfo,breadcrumbs} from './seo';
import {faqs} from './data';
const articleDate = new Intl.DateTimeFormat('en-US',{dateStyle:'long',timeZone:'UTC'});
const moreFaqs=[['Is a consultation a confirmed booking?','No. The form saves an inquiry. It does not reserve a meeting, a team member or an engagement. Scope and availability need to be agreed separately.'],['Can you approve payments or file returns for us?','Those responsibilities are not implied by preparation support. Your authorized team retains payment release, final return review and filing authority unless a separate signed agreement explicitly establishes a different permitted scope.'],['Are CFO services available?','Not currently. CFO services and part-time CFO staffing have not been launched by Accentra. The relevant pages clearly state that availability.'],['Can we see published client results?','No verified Accentra case studies or approved testimonials have been supplied for publication yet. Our guides are general working guidance, not claims of client outcomes.']];
export function Related({paths,title='Explore related support'}:{paths:string[];title?:string}){return <section className="related-pages"><h2>{title}</h2><div className="related-grid">{paths.map(path=>{const i=pageInfo(path.replace(/^\//,''));return i?<a key={path} href={path}><span className="eyebrow">ACCENTRA ACCOUNTING</span><h3>{i.title}</h3><p>{i.description}</p><span className="textlink">Explore this page</span></a>:null})}</div></section>}
const taxWorkpaperGuides = new Set([
  'blogs/outsource-1040-tax-preparation-pilot',
  'blogs/form-1065-workpaper-handoff-checklist',
  'blogs/1120s-tax-workpapers-review-checklist',
]);

const serviceGuideLinks: Record<string, { href: string; label: string }> = {
  "blogs/choosing-outsourced-bookkeeping": {
    "href": "/services/accounting-bookkeeping",
    "label": "outsourced bookkeeping for CPA firms"
  },
  "blogs/white-label-client-communication": {
    "href": "/services/white-label-bookkeeping",
    "label": "white-label bookkeeping support"
  },
  "blogs/offshore-accountant-interview": {
    "href": "/services/hire-dedicated-accountant",
    "label": "dedicated accountant support"
  },
  "blogs/accounts-payable-outsourcing-controls": {
    "href": "/services/accounts-payable",
    "label": "accounts payable outsourcing support"
  }
};

function ArticleBlock({text,tableCaption}:{text:string;tableCaption:string}){
  if(text.startsWith('| ')){
    const [head,,...rows]=text.split('\n').map(line=>line.slice(1,-1).split('|').map(cell=>cell.trim()));
    return <div className="article-table"><table>
      <caption>{tableCaption}</caption>
      <thead><tr>{head.map(cell=><th key={cell} scope="col">{cell}</th>)}</tr></thead>
      <tbody>{rows.map(([label,...cells])=><tr key={label}>
        <th scope="row">{label}</th>
        {cells.map((cell,index)=><td key={index}>{cell}</td>)}
      </tr>)}</tbody>
    </table></div>;
  }
  // Only link known article routes and trusted reference publishers.
  const parts=text.split(/\[([^\]]+)\]\((https:\/\/(?:www\.accentraaccounting\.com\/(?:blogs|services)\/[a-z0-9-]+|(?:www\.law\.cornell\.edu|www\.irs\.gov|kb\.drakesoftware\.com|www\.thomsonreuters\.com|www\.wolterskluwer\.com|accountants\.intuit\.com|www\.fbi\.gov)\/[\w./-]+))\)/g);
  return <p>{parts.map((part,index)=>{
    if(index%3===1)return <a key={index} href={parts[index+1].replace('https://www.accentraaccounting.com/', '/')}>{part}</a>;
    if(index%3===0)return part;
    return null;
  })}</p>;
}

export function AuthorProfiles() {
  return <section className="wrap" aria-label="Blog authors">
    <h2>Meet our authors</h2>
    <div className={styles.profiles}>
      {(['craig', 'hannah'] as const).map(key => {
        const person = authors[key];
        return <div key={key} id={person.id} className={styles.profile}>
          <span aria-hidden="true" className={styles.avatar} data-author={key} />
          <div><h3>{person.name}, {person.role}</h3><p>{person.focus}</p></div>
        </div>;
      })}
    </div>
  </section>;
}

const brandedBlogThumbs = new Set(["blogs/tax-preparer-vs-tax-reviewer","blogs/dedicated-tax-preparer-cost-2027","blogs/white-label-tax-return-deliverables","blogs/cch-axcess-outsourced-tax-preparation","blogs/lacerte-outsourced-tax-preparation","blogs/dedicated-accountant-vs-hourly","blogs/missing-k1-tax-workflow","blogs/schedule-c-e-outsourcing","blogs/offshore-month-end-close-team","blogs/ap-vendor-payment-exceptions"]);

function ArticleHero({ page }: { page: ExpandedPage }) {
  const person = page.author && authors[page.author];
  return (
    <>
      <section className={brandedBlogThumbs.has(page.path) ? `${styles.hero} ${styles.staffingHero}` : styles.hero}>
        <img src={page.thumb} alt={page.thumbAlt ?? ''} fetchPriority="high" />
        <div className={`wrap ${styles.intro}`}>
          <nav aria-label="Breadcrumb" className="page-breadcrumbs">
            <a href="/">Home</a>
            <span aria-hidden="true"> / </span>
            <a href="/blogs">Blog</a>
            {page.group !== 'Blog' && <span> / {page.group}</span>}
          </nav>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
        </div>
      </section>
      <div className={`wrap ${styles.byline}`}>
        <div className={styles.profile}>
          {person && <span aria-hidden="true" className={styles.avatar} data-author={page.author} />}
          <p>By {person ? <><a href={'/about#' + person.id}>{person.name}</a>, {person.role}</> : <a href="/about">Accentra Accounting</a>}<br />
          {page.datePublished && <>Published <time dateTime={page.datePublished}>{articleDate.format(new Date(page.datePublished))}</time></>}
          {page.dateModified && <> · Updated <time dateTime={page.dateModified}>{articleDate.format(new Date(page.dateModified))}</time></>}
          </p>
        </div>
        <a href="#article-body">Read the article ↓</a>
      </div>
    </>
  );
}

export default function Expanded({path}:{path:string}){if(path==="blogs")return <BlogIndex posts={expanded.filter(p=>p.path.startsWith("blogs/")).sort((a,b)=>(b.datePublished||'').localeCompare(a.datePublished||'')).map(({path,title,description,group,thumb,author,datePublished})=>({path,title,description,group,thumb,authorName:author && authors[author].name,datePublished}))}/>;const page=expanded.find(p=>p.path===path)!;const serviceGuide=serviceGuideLinks[path];const isArticle = path.startsWith('blogs/');
return <>
  {isArticle ? <ArticleHero page={page} /> : (<section className="page-hero"><div className="wrap illustrated-heading"><div><nav className="page-breadcrumbs" aria-label="Breadcrumb">{breadcrumbs(path).map((b,n,all)=><span key={b.url}>{n>0&&<span aria-hidden="true"> / </span>}{n===all.length-1?<span aria-current="page">{b.name}</span>:<a href={b.url}>{b.name}</a>}</span>)}</nav><span className="eyebrow">{page.group}</span><h1>{page.title}</h1><p>{page.description}</p>{page.status&&<span className="availability-label">{page.status}</span>}</div><PageVisual subject={page.path} image={page.thumb} alt={page.thumbAlt}/></div></section>)}
  <section className={isArticle ? `section wrap expanded-content ${styles.body}` : 'section wrap expanded-content'}>{page.headline&&<h2 className="expanded-headline">{page.headline}</h2>}{page.kind==='faq'?<div className="faq-list">{[...faqs,...moreFaqs].map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>:page.sections.length>0?<div className="editorial-layout"><article id="article-body" className="editorial-body">{page.photoCredit&&<p className="small">Illustrative photo by <a href={page.photoCredit.url}>{page.photoCredit.name} on Pexels</a></p>}{page.answer&&<p className="article-answer">{page.answer}</p>}{taxWorkpaperGuides.has(path)&&<p>Need help preparing this batch? See what our <a href="/services/tax-preparation">outsourced tax preparation service</a> covers and what your reviewer gets back.</p>}{serviceGuide&&<p>See what Accentra handles and what stays with your team when you use our <a href={serviceGuide.href}>{serviceGuide.label}</a>.</p>}{page.sections.map((s,i)=><section id={'section-'+i} key={s.title}><h2>{s.title}</h2>{s.text.split("\n\n").map((paragraph,index)=><ArticleBlock key={index} text={paragraph} tableCaption={s.title}/>)}{path==='blogs/tax-preparer-vs-tax-reviewer'&&s.title==='How many more returns would each hire finish?'&&<TaxStaffingCalculator/>}</section>)}</article><aside className="editorial-aside"><span className="eyebrow">ON THIS PAGE</span>{page.sections.map((s,i)=><a href={'#section-'+i} key={s.title}>{s.title}</a>)}<div className="aside-cta"><h3>A question about your firm?</h3><p>Start with your workload. We’ll discuss the right scope.</p><a className="button" href="/contact">{page.cta||'Talk with Accentra'}</a></div></aside></div>:null}<Related paths={page.related} title={page.kind==='hub'?'Explore the collection':'Continue exploring'}/></section>{!page.status&&<section className="cta"><div className="wrap"><span className="eyebrow">BUILD A WORKING PARTNERSHIP</span><h2>Start with the work<br/>you need help with.</h2><p>Tell us about your firm, your systems and the support you have in mind.</p><a className="button light" href="/contact">Schedule a Consultation</a></div></section>}</>}
