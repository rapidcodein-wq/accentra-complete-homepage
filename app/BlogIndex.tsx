'use client';
import {useState} from 'react';
import type {ExpandedPage} from './seo';

type BlogSummary = Pick<ExpandedPage,'path'|'title'|'description'|'group'|'thumb'>;
const topicOf = (p:BlogSummary) => p.group==='Blog'?'Practice management':p.group;

export default function BlogIndex({posts}:{posts:BlogSummary[]}){
  const topics = [...new Set(posts.map(topicOf))];
  const [topic,setTopic]=useState('');
  const [query,setQuery]=useState('');
  const visible=posts.filter(p=>(!topic||topicOf(p)===topic)&&(p.title+' '+p.description+' '+topicOf(p)).toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="wrap post-library"><header className="blog-intro"><a href="/resources">Resources</a><h1>Accounting outsourcing blog</h1><p>Field notes for US CPA firms. Find a checklist for your next close, plan for tax season, or work through a staffing decision.</p></header>
  <div className="post-controls"><label>Search articles<input type="search" placeholder="Try month-end close" value={query} onChange={e=>setQuery(e.target.value)}/></label><label>Browse by topic<select value={topic} onChange={e=>setTopic(e.target.value)}><option value="">All topics</option>{topics.map(t=><option key={t}>{t}</option>)}</select></label></div>
  <p aria-live="polite">{visible.length} {visible.length===1?'article':'articles'}</p><div className="post-grid">{visible.map(p=><a href={'/'+p.path} key={p.path}>{p.thumb&&<img src={p.thumb} alt="" width="960" height="540" loading="lazy"/>}<div><small>{topicOf(p)}</small><h2>{p.title}</h2><p>{p.description}</p></div></a>)}</div>{!visible.length&&<button onClick={()=>{setTopic('');setQuery('')}}>Clear filters</button>}</section>
}
