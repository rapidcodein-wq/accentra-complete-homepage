import Site from '../Site';
import {notFound,permanentRedirect} from 'next/navigation';
import {allPaths,pageInfo,metadataFor,jsonLdFor} from '../seo';
const aliases:Record<string,string>={'schedule-a-call':'contact','about/careers':'careers','privacy-policy':'privacy','terms-conditions':'terms','services/white-label-accounting-services':'services/white-label-accounting','services/white-label-bookkeeping-services':'services/white-label-bookkeeping'};
export function generateStaticParams() {
  return [...new Set([...allPaths, ...Object.keys(aliases)])]
    .filter(Boolean)
    .map(path => ({slug: path.split('/')}));
}
export async function generateMetadata({params}:{params:Promise<{slug:string[]}>}){const {slug}=await params;return metadataFor(aliases[slug.join('/')]||slug.join('/'))}
export default async function Page({params}:{params:Promise<{slug:string[]}>}){const {slug}=await params;const path=slug.join('/');if(aliases[path])permanentRedirect('/'+aliases[path]);if(!pageInfo(path))notFound();return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLdFor(path)}}/><Site path={path}/></>}
