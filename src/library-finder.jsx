import { localize } from "./localize.js";
import React from "react";
import { Bookmark, Search, X, ArrowUpRight } from "lucide-react";
import { authorName, profileHref, textFor } from "./editorial.js";
import { saints } from "./saints-data.js";
import { publicHref } from "./seo-pages.js";
import "./library-finder.css";

const labels = {
 en:["Search the library","Saints, teachings and pages","Saved","Save","Remove","Show more","Saved on this device","Storage unavailable. Changes are temporary."],
 ckb:["گەڕان لە کتێبخانەدا","پایەپیرۆزان، فێرکردنەکان و پەڕەکان","پاشەکەوتکراوەکان","پاشەکەوتکردن","لابردن","زیاتر پیشان بدە","لەسەر ئەم ئامێرە پاشەکەوت دەکرێت","پاشەکەوتکردن بەردەست نییە. گۆڕانکارییەکان کاتین."],
 kmr:["Di pirtûkxaneyê de bigere","Pîroz, hînkirin û rûpel","Yên tomarkirî","Tomar bike","Rake","Zêdetir nîşan bide","Li ser vê amûrê tê tomarkirin","Tomarkirin ne gengaz e. Guhertin demkî ne."],
 ru:["Поиск по библиотеке","Святые, учения и страницы","Закладки","Сохранить","Удалить","Показать ещё","Хранится на этом устройстве","Хранилище недоступно. Изменения временные."],
 ka:["ძიება ბიბლიოთეკაში","წმინდანები, სწავლებები და გვერდები","სანიშნეები","შენახვა","წაშლა","მეტის ჩვენება","ინახება ამ მოწყობილობაზე","შენახვა შეუძლებელია. ცვლილებები დროებითია."]
};
localize(labels);
const key="orthodox.library.v1";
function fold(value) {
 return String(value || "").toLowerCase().normalize("NFD").replace(/[\p{M}\u200c\u200dـ]/gu,"").replace(/ي|ى/g,"ی").replace(/ك/g,"ک").replace(/\s+/g," ").trim();
}
function readSaved(){
 try {
  const data=JSON.parse(localStorage.getItem(key)||"[]");
  if(Array.isArray(data)) return data.filter(id=>typeof id==="string");
 } catch {}
 return [];
}
export function LibraryFinder({cms,t,w,ew,language}){
 const [title,hint,savedLabel,save,remove,more,local,warning]=labels[language]||labels.en;
 const [saved,setSaved]=React.useState(readSaved);
 const [failed,setFailed]=React.useState(false);
 const [query,setQuery]=React.useState("");
 const [only,setOnly]=React.useState(false);
 const [limit,setLimit]=React.useState(6);
 const input=React.useRef(null);
 const rows=React.useMemo(()=>{
  const langs=["en","ckb","kmr","ka","ru"];
  const entries=[];
  function add(id,href,name,group,aliases=[]){
   if(name && href) entries.push({id,href,name,group,index:fold([name,group,...aliases].join(" "))});
  }
  for(const [page,name] of [["bible",t.bible],["prayers",t.prayers],["saints",w.saints],["doctrine",ew.doctrineTitle||w.teaching],["councils",w.councils],["ai",t.ai],["fathers",t.fathers],["about",w.about]])
   add(page,publicHref(page),name,"",[page]);
  for(const a of (cms.ready?cms.authors:saints)){
   add("saint:"+a.id,cms.ready?profileHref(a):"#saint?id="+a.id,authorName(a,language),w.saints,langs.map(l=>authorName(a,l)));
  }
  if(cms.ready) for(const d of cms.doctrines){
   const names=langs.map(l=>textFor(d,"title",l));
   if(d.slug) add("article:"+d.slug,"#article?id="+d.slug,textFor(d,"title",language)||names.find(Boolean),d.category==="council"?w.councils:ew.doctrineTitle,[...names,d.council_year]);
  }
  return entries;
 },[cms.ready,cms.authors,cms.doctrines,language,t,w,ew]);
 const terms=fold(query).split(" ").filter(Boolean);
 const pinned=rows.filter(r=>saved.includes(r.id));
 const matches=(only?pinned:rows).filter(r=>terms.every(word=>r.index.includes(word)));
 const results=only||terms.length?matches:pinned.length?pinned:rows.slice(0,4);
 function toggle(id){
  const next=saved.includes(id)?saved.filter(x=>x!==id):[id,...saved];
  setSaved(next);
  try {localStorage.setItem(key,JSON.stringify(next));setFailed(false)} catch {setFailed(true)}
 }
 function reset(){setQuery("");setOnly(false);setLimit(6);input.current?.focus()}
 return <section className="home-library-tools oik-find" aria-label={title}>
  <h2>{title}</h2>
  <div className="of-controls">
   <div className="of-field"><Search size={19}/>
    <input ref={input} aria-label={title} placeholder={hint} value={query} onKeyDown={e=>{if(e.key==="Escape")reset()}} onChange={e=>{setQuery(e.target.value);setLimit(6)}}/>
    {(query||only)&&<button type="button" aria-label={t.all} onClick={reset}><X size={18}/></button>}
   </div>
   <button type="button" aria-pressed={only} onClick={()=>{setOnly(!only);setLimit(6)}}><Bookmark size={17}/>{savedLabel} · {pinned.length}</button>
  </div>
  <small role="status">{failed?warning:!results.length&&(terms.length||only)?t.noResults:local}</small>
  <div className="of-grid">{results.slice(0,limit).map(r=>{
   const active=saved.includes(r.id);
   return <div className="of-row" key={r.id}>
    <a href={r.href}><span><small>{r.group}</small><bdi>{r.name}</bdi></span><ArrowUpRight size={16}/></a>
    <button type="button" aria-label={(active?remove:save)+" "+r.name} aria-pressed={active} onClick={()=>toggle(r.id)}><Bookmark size={18} fill={active?"currentColor":"none"}/></button>
   </div>
  })}</div>
  {results.length>limit&&<button type="button" onClick={()=>setLimit(limit+12)}>{more} · {results.length-limit}</button>}
 </section>
}
