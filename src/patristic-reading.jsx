import React,{useEffect,useState} from "react";
import {translationsFor,localHomilies} from "./patristic-translations.js";
const words={
en:["Read full text here","Original English passage","Sorani translation (editorial draft; awaiting review)","Source / attribution","Full text not yet imported","Loading…","Unable to load text","English historical translation"],
ckb:["دەقی تەواو لێرە بخوێنەوە","دەقی ئینگلیزیی سەرچاوە","وەرگێڕانی سۆرانی (ڕەشنووس؛ پێویستی بە پێداچوونەوە هەیە)","سەرچاوە","دەقی تەواو هێشتا زیاد نەکراوە","چاوەڕوان بە…","دەقەکە بار نەکرا","وەرگێڕانی مێژوویی ئینگلیزی"],
ka:["სრული ტექსტის წაკითხვა","ინგლისური წყაროს მონაკვეთი","სორანული თარგმანი (სარედაქციო პროექტი)","წყარო","სრული ტექსტი ჯერ არ დამატებულა","იტვირთება…","ტექსტი ვერ ჩაიტვირთა","ისტორიული ინგლისური თარგმანი"]
};
const soraniExcerpts = {
  "augustine:1:3": "باوەڕ مەکە ئەوەی هەموو شتێکی بەهۆیەوە دروست بوو، خۆی دروست کرابێت، تا وشە نوێت بکاتەوە، ئەو وشەیەی هەموو شتێک نوێ دەکاتەوە.",
  "cyril:4:2": "بەڵێ، چونکە دووەمێک نییە.",
};
export function HistoricalReading({source,chapter,verse,language}){
 const w=words[language]||words.en;
 const rows=translationsFor(source.author,source.number,chapter,verse);
 const key=source.author+"-"+source.number;
 const local=localHomilies.includes(key);
 const soraniExcerpt = soraniExcerpts[`${source.author}:${source.number}:${verse}`];
 const [open,setOpen]=useState(false),[data,setData]=useState(null),[error,setError]=useState(false);
 useEffect(()=>{if(!open||!local)return;const c=new AbortController();setError(false);
 fetch("/patristic/john/"+key+".json",{signal:c.signal}).then(r=>{if(!r.ok)throw Error("source unavailable");return r.json()}).then(d=>{if(!c.signal.aborted&&d.author===source.author&&d.number===source.number)setData(d)}).catch(()=>{if(!c.signal.aborted)setError(true)});
 return()=>c.abort();},[open,key,local,source.author,source.number]);
 return <div className="historical-reading">
 {rows.map((r,i)=><div key={i} className="historical-passage">{language==="ckb"?<><p className="study-source-reference">{w[2]}</p><blockquote lang="ckb" dir="rtl">{r.ckb}</blockquote><details><summary>{w[1]}</summary><blockquote lang="en" dir="ltr">{r.en}</blockquote></details></>:<blockquote lang="en" dir="ltr">{r.en}</blockquote>}</div>)}
 {source.author==="chrysostom"&&source.number===39&&chapter===5&&verse===23&&(
  <>
  <div className="historical-passage" lang="ckb" dir="rtl">
   <p className="study-source-reference">وتاری ٣٩، بەشی ٢ · وەرگێڕانی سۆرانی لە دەقی یۆنانییەوە</p>
   <blockquote>«دەبینیت چۆن ڕێزی کوڕ بە ڕێزی باوکەوە بەستراوەتەوە؟ […] چونکە کڕۆک و شکۆ یەکن.»</blockquote>
   <blockquote>«بۆیە سەرەتا فەرمووی: ‹تا ڕێز لە کوڕ بگرن، هەروەک ڕێز لە باوک دەگرن.› کاتێک دەفەرموێت: ‹هەرکەس ڕێز لە کوڕ نەگرێت، ڕێز لە باوکیش ناگرێت›، دەبێت تێبگەیت کە مەبەستی <strong>هەمان ڕێزە</strong>.»</blockquote>
   <p>بە لای پایەپیرۆز یۆحەنای دەمزێڕینەوە، کوڕ شایەنی هەمان ڕێزە کە باوک شایەنیەتی، چونکە باوک و کوڕ یەک کڕۆکی خودایی و یەک شکۆیان هەیە.</p>
  </div>
   <details open={language!=="ckb"}>
    <summary lang="en">English translation</summary>
  <div className="historical-passage" lang="en" dir="ltr">
   <p className="study-source-reference">Homily 39, §2 · English translation from the Greek</p>
   <blockquote>“Do you see how the honor of the Son is bound up with the honor of the Father? […] For the essence and the glory are one.”</blockquote>
   <blockquote>“That is why he first said, ‘That they may honor the Son just as they honor the Father.’ Then, when he says, ‘Whoever does not honor the Son does not honor the Father,’ you are to understand that he means <strong>the very same honor</strong>.”</blockquote>
   <p>For Chrysostom, the Son deserves the same honor as the Father because they share one divine essence and one glory.</p>
   <a className="text-link" href="https://chretienorthodox.wordpress.com/2014/01/29/39%CE%B7-%CE%BF%CE%BC%CE%B9%CE%BB%CE%B9%CE%B1-%CF%84%CE%BF%CF%85-%CE%B1%CE%B3%CE%B9%CE%BF%CF%85-%CE%B9%CF%89%CE%B1%CE%BD%CE%BD%CE%BF%CF%85-%CF%84%CE%BF%CF%85-%CF%87%CF%81%CF%85%CF%83%CE%BF%CF%83/" target="_blank" rel="noreferrer">Greek text ↗</a>
  </div>
   </details>
  </>
 )}
 {!rows.length&&source.excerpt&&(language==="ckb"&&soraniExcerpt
   ? <><blockquote lang="ckb" dir="rtl">{soraniExcerpt}</blockquote><details><summary>{w[1]}</summary><blockquote lang="en" dir="ltr">{source.excerpt}</blockquote></details></>
   : <blockquote lang="en" dir="ltr">{source.excerpt}</blockquote>)}
 {local?<details onToggle={e=>setOpen(e.currentTarget.open)}><summary>{w[0]}</summary>{error?<p>{w[6]}</p>:data?<><p className="study-source-reference">{w[7]} · {data.edition}</p><div className="historical-full-text" lang="en" dir="ltr">{data.text.split(/\n\n+/).map((p,i)=><p key={i}>{p}</p>)}</div><a className="text-link" href={data.source} target="_blank" rel="noreferrer">{w[3]}</a></>:<p>{w[5]}</p>}</details>:<p className="study-source-reference">{w[4]}</p>}
 <a className="text-link historical-attribution" href={source.url} target="_blank" rel="noreferrer">{w[3]} ↗</a>
 </div>;
}
