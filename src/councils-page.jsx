import React from "react";
import { textFor } from "./editorial.js";
import { councilTerms } from "./council-fix.js";
import "./councils-page.css";

const icon = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=640`;
const page = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;
const councils = {
  "council-325": { about: "چاودێران دژی فێرکارییەکەی ئاریۆس کۆبوونەوە و ڕایانگەیاند کە کوڕ بەڕاستی خودایە و هاوکڕۆکی باوکە و باوەڕنامەیان داڕشت", ordinal: "یەکەم", roman: "I", file: "First Council of Nicaea Michael Damaskinos.png", license: "Public domain", name: "ئەنجومەنی نیقیای یەکەم" },
  "council-381": { about: "چاودێران خوایەتیی ڕەوانی پیرۆزیان ڕاگەیاند کە لەگەڵ باوک و کوڕ دەپەرسترێت و باوەڕنامەی نیقیایان تەواو کرد", ordinal: "دووەم", roman: "II", file: "Council of Constantinople 381-stavropoleos church.jpg", license: "Public domain" },
  "council-431": { about: "چاودێران دژی نەستۆریۆس ڕایانگەیاند کە مەسیح یەک کەسە و مەریەمی پاکیزە بەڕاستی تێئۆتۆکۆسە واتە دایکی خودا", ordinal: "سێیەم", roman: "III", file: "Третий Вселенский Собор.jpg", license: "Public domain" },
  "council-451": { about: "چاودێران ڕایانگەیاند کە یەک مەسیح لە دوو سروشتدا دەناسرێت خودایی و مرۆیی بەبێ تێکەڵبوون و گۆڕان و دابەشبوون و جیابوونەوە", ordinal: "چوارەم", roman: "IV", file: "Четвертый Вселенский Собор.jpg", license: "Public domain" },
  "council-553": { about: "چاودێران دووپاتیان کردەوە کە مەسیح یەک کەسە و ئەوەی بە جەستە لە خاچ درا یەکێکە لە سێیەکی پیرۆز", ordinal: "پێنجەم", roman: "V", file: "Пятый Вселенский Собор.jpg", license: "Public domain" },
  "council-680-681": { about: "چاودێران ڕایانگەیاند کە مەسیح دوو ویست و دوو کردەی هەیە خودایی و مرۆیی و ویستی مرۆیی گوێڕایەڵی ویستی خوداییە", ordinal: "شەشەم", roman: "VI", file: "Sixth Ecumenical Council - Bucharest - Biserica Schitul Darvari interior 11 (cropped).jpg", license: "CC BY-SA 4.0" },
  "council-787": { about: "چاودێران ڕێزگرتنی وێنۆکە پیرۆزەکانیان پاراست کە ئەو ڕێزە دەگاتە کەسی ناو وێنۆکەکە بەڵام پەرستش تەنها بۆ خودایە", ordinal: "حەوتەم", roman: "VII", file: "Seventh ecumenical council (Icon).jpg", license: "Public domain" },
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
            <li id={d.slug} className="cn-item" key={d.id}>
              <a className="cn-card" href={`#article?id=${d.slug}`}>
                <span className="cn-text">
                  <span className="cn-year">{[mark(d.slug), digits(d.council_year, language)].filter(Boolean).join("  ")}</span>
                  <strong>{name}</strong>
                  <span className="cn-about">{(ckb && meta?.about) || textFor(d, "subtitle", language)}</span>
                </span>
                {meta && (
                  <span className="cn-round">
                    <img src={icon(meta.file)} alt="" loading="lazy" />
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ol>
      <details className="cn-credits">
        <summary>Wikimedia Commons</summary>
        {items.map((d) => councils[d.slug] && (
          <a key={d.id} dir="ltr" href={page(councils[d.slug].file)} target="_blank" rel="noreferrer">{councils[d.slug].roman}. {councils[d.slug].file}, {councils[d.slug].license}</a>
        ))}
      </details>
      {!items.length && <p className="cn-empty">{words.empty}</p>}
    </div>
  );
}
