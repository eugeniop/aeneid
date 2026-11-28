import React from 'react';
import {createRoot} from 'react-dom/client';
import Markdown from 'react-markdown';
import {parse} from 'yaml';
import './style.css';
const sections = {lessons:'Weekly lessons',books:'The twelve books',syllabus:'Syllabus',bibliography:'Bibliography',vocabulary:'Latin vocabulary',reflections:'Personal reflections'};
const entries = Object.entries(import.meta.glob('../content/**/*.md',{query:'?raw',import:'default',eager:true})).map(([path,raw])=>{
 const match=raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
 if(!match) throw Error('Missing front matter: '+path);
 const meta=parse(match[1]); const [,section,slug]=path.split('/').slice(-3);
 if(!meta.title || !['draft','published'].includes(meta.status) || !sections[section]) throw Error('Invalid metadata: '+path);
 return {meta,section,slug:slug.replace(/\.md$/,''),body:match[2]};
}).filter(e=>e.meta.status==='published').sort((a,b)=>a.slug.localeCompare(b.slug));
function App(){
 const [route,setRoute]=React.useState(location.hash.slice(1)||'/');
 React.useEffect(()=>{const update=()=>setRoute(location.hash.slice(1)||'/');window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[]);
 const [,section,slug]=route.split('/');
 const entry=entries.find(e=>e.section===section&&e.slug===slug);
 const title=entry?.meta.title||sections[section]|| (section?'Page not found':'A year with Virgil');
 React.useEffect(()=>{document.title=title+' | ANNVS VERGILIANVS';document.getElementById('main').focus();},[route,title]);
 return <><a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById('main').focus()}}>Skip to content</a><header><a className="brand" href="#/" lang="la">ANNVS VERGILIANVS — MMXXVII</a><nav aria-label="Main navigation">{Object.entries(sections).map(([key,label])=><a key={key} href={'#/'+key} aria-current={section===key?'page':undefined}>{label}</a>)}</nav></header><main id="main" tabIndex={-1}><h1>{title}</h1>{entry?<><p className="meta">{entry.meta.author || ''}{entry.meta.date?' · '+entry.meta.date:''}</p><Markdown>{entry.body}</Markdown><a href={'#/'+section}>Back to {sections[section]}</a></>:section&&sections[section]&&!slug?<>{entries.filter(e=>e.section===section).length?<ul>{entries.filter(e=>e.section===section).map(e=><li key={e.slug}><a href={'#/'+section+'/'+e.slug}>{e.meta.title}</a></li>)}</ul>:<p>Content will be published as the study progresses.</p>}</>:section?<p>This page is unavailable. <a href="#/">Return home.</a></p>:<><p className="intro">A year-long study of Virgil’s Aeneid, beginning January 4, 2027.</p><p>Twelve books. Fifty-two weeks. Literature, Latin, history, mythology and philosophy.</p><p>The objective is not merely to finish the Aeneid, but to spend a year in conversation with Virgil.</p><a href="#/syllabus">Explore the study plan</a></>}</main><footer><a href="https://github.com/eugeniop/aeneid">Project repository</a> · An independent educational project.</footer></>;
}
createRoot(document.getElementById('root')).render(<App/>);
