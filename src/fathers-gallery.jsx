import React, { useState } from "react";
import { useEditorialResource } from "./editorial-context.jsx";
import { authorName, textFor, metadataFor } from "./editorial.js";
import { withVerifiedIcon } from "./saint-icons-2026.js";
import { fatherInfo, fatherKey, colorQuote, legend } from "./fathers-model.js";
import { CopyButton } from "./saints-experience.jsx";
import "./fathers-gallery.css";

const ui = {
  ckb: { title: "وتەی باوکانی کڵێسا", intro: "پایەپیرۆزێک هەڵبژێرە بۆ خوێندنەوەی وتەکانی", back: "هەموو باوکان", born: "ساڵی تاکخران", read: "وتەکانی", key: "مانای ڕەنگەکان", source: "سەرچاوە", loading: "بارکردن…", retry: "دووبارە هەوڵ بدە", search: "گەڕان", topics: "هەموو بابەتەکان", none: "هیچ نەدۆزرایەوە" },
  en: { title: "Sayings of the Church Fathers", intro: "Choose a saint to read his sayings", back: "All Fathers", born: "Born", read: "Sayings", key: "What the colours mean", source: "Source", loading: "Loading…", retry: "Try again", search: "Search", topics: "All topics", none: "Nothing found" },
};

const ChurchIcon = () => (
  <svg className="ff-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M12 1.5v6M9.8 3.5h4.4M6.5 13c0-3.6 3.2-4 5.5-5.500C14.3 9 17.500 9.400 17.500 13M5 13h14v9H5zM10 22v-4a2 2 0 0 1 4 0v4" /></svg>
);
const StarIcon = () => (
  <svg className="ff-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1l2 8 8 3-8 3-2 8-2-8-8-3 8-3z" /></svg>
);

function ColorKey({ title, lang }) {
  return (
    <div className="ff-key">
      <h2>{title}</h2>
      <ul className="ff-legend">{legend.map((item) => <li key={item.kind} className={"ff-" + item.kind}>{item[lang]}</li>)}</ul>
    </div>
  );
}

function Portrait({ father }) {
  const [broken, setBroken] = useState(false);
  return (
    <span className="ff-halo">
      <span className="ff-face">
        {father.image && !broken ? <img src={father.image} alt="" loading="lazy" onError={() => setBroken(true)} /> : <img className="ff-cross" src="/kurdistan-cross-transparent.svg" alt="" />}
      </span>
    </span>
  );
}

export function groupByFather(quotes, language) {
  const map = new Map();
  for (const quote of quotes) {
    const author = quote.author ? withVerifiedIcon(quote.author) : null;
    const key = fatherKey(author, quote);
    if (!map.has(key)) {
      const info = fatherInfo[key] || {};
      map.set(key, { key, info, quotes: [], name: author ? authorName(author, language) : quote.father, image: info.image || author?.icon_url });
    }
    map.get(key).quotes.push(quote);
  }
  return [...map.values()].sort((a, b) => (a.info.sort ?? 9999) - (b.info.sort ?? 9999));
}

export function FathersGallery({ language, route = "" }) {
  const w = ui[language] || ui.en;
  const resource = useEditorialResource("/quotes?limit=100&page=1");
  const [search, setSearch] = useState(""), [topic, setTopic] = useState("");
  const all = resource.data?.quotes || [];
  const topics = [...new Set(all.map((q) => q.topic).filter(Boolean))];
  const needle = search.trim().toLocaleLowerCase();
  const id = new URLSearchParams(route.split("?")[1]).get("id");
  const shown = id ? all : all.filter((q) => (!topic || q.topic === topic) && (!needle || [q.author?.name_ckb, q.author?.name_en, q.father, q.text_ckb, q.text_en, q.text_kmr].join(" ").toLocaleLowerCase().includes(needle)));
  const fathers = groupByFather(shown, language);
  const father = fathers.find((f) => f.key === id);
  const lang = language === "ckb" ? "ckb" : "en";

  if (!resource.data) return (
    <section className="page ff-page"><h1>{w.title}</h1>
      <p role="status">{resource.error ? <button onClick={resource.retry}>{w.retry}</button> : w.loading}</p>
    </section>
  );

  const born = (f) => f.info.born?.[lang];
  if (father) return (
    <section className="page ff-page">
      <a className="ff-back" href="#fathers">{language === "ckb" ? "→" : "←"} {w.back}</a>
      <header className="ff-hero">
        <Portrait father={father} />
        <h1>{father.name}</h1>
        {father.info.rank && <p className="ff-rank"><ChurchIcon />{father.info.rank[lang]}</p>}
        {born(father) && <p className="ff-born"><StarIcon />{w.born}: {born(father)}</p>}
      </header>
      <ColorKey title={w.key} lang={lang} />
      <ol className="ff-sayings">
        {father.quotes.map((q) => {
          const text = textFor(q, "text", language) || q.text_en;
          const reference = metadataFor(q, "reference", language);
          const { question, parts } = colorQuote(text);
          return (
            <li key={q.id} className={question ? "ff-saying ff-asked" : "ff-saying"}>
              <blockquote dir="auto">{parts.map((p, i) => p.kind ? <mark key={i} className={"ff-" + p.kind}>{p.text}</mark> : p.text)}</blockquote>
              <footer>
                <CopyButton language={language} text={[text, father.name, reference].filter(Boolean).join("\n")} />
                {q.source_url ? <a href={q.source_url} target="_blank" rel="noreferrer">{w.source} ↗</a> : reference && <span>{reference}</span>}
              </footer>
            </li>
          );
        })}
      </ol>
    </section>
  );

  return (
    <section className="page ff-page">
      <header className="ff-title"><h1>{w.title}</h1><p>{w.intro}</p></header>
      <ColorKey title={w.key} lang={lang} />
      <div className="ff-filters">
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={w.search} aria-label={w.search} />
        <select value={topic} onChange={(e) => setTopic(e.target.value)} aria-label={w.topics}>
          <option value="">{w.topics}</option>
          {topics.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      {!fathers.length && <p role="status">{w.none}</p>}
      <ul className="ff-grid">
        {fathers.map((f) => (
          <li key={f.key}>
            <a className="ff-card" href={"#fathers?id=" + encodeURIComponent(f.key)}>
              <Portrait father={f} />
              <strong>{f.name}</strong>
              {f.info.rank && <span className="ff-rank"><ChurchIcon />{f.info.rank[lang]}</span>}
              {born(f) && <span className="ff-born"><StarIcon />{born(f)}</span>}
              <span className="ff-button">{w.read} <b>{language === "ckb" ? f.quotes.length.toLocaleString("ar-EG") : f.quotes.length}</b></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
