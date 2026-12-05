import Site from './Site';
import {metadataFor,jsonLdFor} from './seo';
export const metadata=metadataFor('');
export default function Home(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLdFor('')}}/><Site/></>}
