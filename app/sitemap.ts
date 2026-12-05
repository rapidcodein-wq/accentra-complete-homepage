import {allPaths,isNoindex,origin} from './seo';
export default function sitemap(){return allPaths.filter(p=>!isNoindex(p)).map(path=>({url:origin+(path?'/'+path:'/')}))}
