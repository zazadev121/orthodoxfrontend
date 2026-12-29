import React from "react";
import { textFor } from "./editorial.js";
import { councilTerms } from "./council-fix.js";
import "./councils-page.css";

const icon = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=640`;
const page = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;
const councils = {
  "council-325": { ordinal: "یەکەم", roman: "I", file: "First Council of Nicaea Michael Damaskinos.png", license: "Public domain", name: "ئەنجومەنی نیقیای یەکەم" },
  "council-381": { ordinal: "دووەم", roman: "II", file: "Council of Constantinople 381-stavropoleos church.jpg", license: "Public domain" },
  "council-431": { ordinal: "سێیەم", roman: "III", file: "Третий Вселенский Собор.jpg", license: "Public domain" },
  "council-451": { ordinal: "چوارەم", roman: "IV", file: "Четвертый Вселенский Собор.jpg", license: "Public domain" },
  "council-553": { ordinal: "پێنجەم", roman: "V", file: "Пятый Вселенский Собор.jpg", license: "Public domain" },
  "council-680-681": { ordinal: "شەشەم", roman: "VI", file: "Sixth Ecumenical Council - Bucharest - Biserica Schitul Darvari interior 11 (cropped).jpg", license: "CC BY-SA 4.0" },
  "council-787": { ordinal: "حەوتەم", roman: "VII", file: "Seventh ecumenical council (Icon).jpg", license: "Public domain" },
};
const digits = (value, language) =>
  language === "ckb" ? String(value).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) : String(value);

export function CouncilsPage({ language, title, intro, items, search, onSearch, words }) {
  const ckb = language === "ckb";
  const dir = ckb ? "rtl" : "ltr";
  const mark = (slug) => (ckb ? councils[slug]?.ordinal : councils[slug]?.roman) || "";
  const jump = (slug) => document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <div className="cn" dir={dir}>
      <header className="cn-head">
        <img src="/kurdistan-cross-transparent.svg" alt="" width="58" height="58" />
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        <nav className="cn-index" aria-label={title}>
          {items.map((d) => (
            <button type="button" key={d.id} onClick={() => jump(d.slug)}>
              <b>{mark(d.slug)}</b>
              <span>{digits(d.council_year, language)}</span>
            </button>
          ))}
        </nav>
        <input className="cn-search" type="search" value={search} placeholder={words.search} aria-label={words.search} onChange={(e) => onSearch(e.target.value)} />
      </header>
      <ol className="cn-list">
        {items.map((raw) => {
          const d = councilTerms(raw);
          const meta = councils[d.slug];
          const name = (ckb && meta?.name) || textFor(d, "title", language) || words.missingTranslation;
          return (
            <li id={d.slug} className={d.slug === "council-325" ? "cn-item cn-first" : "cn-item"} key={d.id}>
              <span className="cn-medal">{mark(d.slug)}</span>
              {meta && (
                <figure className="cn-arch">
                  <img src={icon(meta.file)} alt={name} loading="lazy" />
                </figure>
              )}
              <div className="cn-plate">
                <span className="cn-year">{digits(d.council_year, language)}</span>
                <h2>{name}</h2>
                <p>{textFor(d, "subtitle", language)}</p>
                <a className="cn-read" href={`#article?id=${d.slug}`}>{words.read}</a>
                {meta && <a className="cn-credit" dir="ltr" href={page(meta.file)} target="_blank" rel="noreferrer">Wikimedia Commons, {meta.license}</a>}
              </div>
            </li>
          );
        })}
      </ol>
      {!items.length && <p className="cn-empty">{words.empty}</p>}
    </div>
  );
}
