import {PrayerHero,PrayerHub,RuleToggle} from "./prayer-experience.jsx";
import React, {useState} from "react";
import {Search} from "lucide-react";
import {russianPrayers} from "./russian-prayers.js";
export function RussianPrayerBook() {
 const [search,setSearch]=useState(""),[topic,setTopic]=useState("");
 const categories=[...new Set(russianPrayers.map(p=>p.topic))];
 const found=russianPrayers.filter(p=>(!topic||p.topic===topic)&&[p.title_ru,p.topic,p.text_ru].join(" ").toLocaleLowerCase("ru").includes(search.trim().toLocaleLowerCase("ru")));
 const own=russianPrayers.map(p=>({id:p.id,title:p.title_ru,text:p.text_ru,when:p.id==="ru-prayer-morning-trinity"?"morning":p.id==="ru-prayer-sleep"?"evening":""}));
 return <div className="page prayers-page" lang="ru" dir="ltr">
 <PrayerHero title="Православный молитвослов" language="ru"/>
 <PrayerHub language="ru" prayers={own}/>
 <aside className="prayer-translation-note"><p>Молитвы приведены на церковнославянском языке в современной кириллической записи без знаков ударения. Это традиционные тексты, а не новые переводы. Отдельные молитвы не заменяют полного утреннего или вечернего правила.</p></aside>
 <label className="search editorial-search"><Search size={18}/><input type="search" value={search} onChange={e=>setSearch(e.target.value)} aria-label="Поиск молитв" placeholder="Поиск по названию или тексту молитвы…"/></label>
 <select className="editorial-topic" value={topic} onChange={e=>setTopic(e.target.value)} aria-label="Раздел молитв"><option value="">Все молитвы</option>{categories.map(c=><option key={c}>{c}</option>)}</select>
 <div className="prayer-list">{found.map(p=><details className="prayer" key={p.id}><summary><h2>{p.title_ru}</h2><span>{p.topic}</span></summary><p className="prayer-text editorial-verbatim">{p.text_ru}</p><RuleToggle id={p.id} language="ru"/>{p.note_ru&&<p className="editorial-review-note">{p.note_ru}</p>}</details>)}</div>
 {!found.length&&<p>Молитвы не найдены.</p>}
 </div>
}
