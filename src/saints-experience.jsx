import { localize } from "./localize.js";
import React, { useEffect, useState } from "react";
import { ArrowUpRight, Check, Minus, Plus, Share2, Copy } from "lucide-react";
import { authorName, profileHref, textFor } from "./editorial.js";
import { nextCommemoration } from "./saints-model.js";

const words = {
  en: { soon: "Next commemorations", today: "Today", tomorrow: "Tomorrow", days: n => `In ${n} days`, sort: "Order", original: "Library order", name: "By name", feast: "By feast day", count: n => `${n} saints`, smaller: "Smaller text", larger: "Larger text", share: "Share", shared: "Link copied", copy: "Copy", copied: "Copied", prev: "Previous saint", next: "Next saint", contents: "On this page", progress: "Reading progress", locale: "en-GB" },
  ckb: { soon: "یادکردنەوەکانی داهاتوو", today: "ئەمڕۆ", tomorrow: "سبەی", days: n => `دوای ${n} ڕۆژ`, sort: "ڕیزکردن", original: "ڕیزی کتێبخانە", name: "بەپێی ناو", feast: "بەپێی ڕۆژی جەژن", count: n => `${n} پایەپیرۆز`, smaller: "نووسینی بچووکتر", larger: "نووسینی گەورەتر", share: "هاوبەشکردن", shared: "بەستەرەکە کۆپی کرا", copy: "کۆپیکردن", copied: "کۆپی کرا", prev: "پایەپیرۆزی پێشوو", next: "پایەپیرۆزی دواتر", contents: "ناوەڕۆک", progress: "پێشکەوتنی خوێندنەوە", locale: "ckb" },
  ka: { soon: "მომავალი ხსენებები", today: "დღეს", tomorrow: "ხვალ", days: n => `${n} დღეში`, sort: "დალაგება", original: "ბიბლიოთეკის რიგი", name: "სახელით", feast: "ხსენების დღით", count: n => `${n} წმინდანი`, smaller: "პატარა შრიფტი", larger: "დიდი შრიფტი", share: "გაზიარება", shared: "ბმული დაკოპირდა", copy: "კოპირება", copied: "დაკოპირდა", prev: "წინა წმინდანი", next: "შემდეგი წმინდანი", contents: "სარჩევი", progress: "კითხვის პროგრესი", locale: "ka-GE" },
  ru: { soon: "Ближайшие дни памяти", today: "Сегодня", tomorrow: "Завтра", days: n => `Через ${n} дн.`, sort: "Порядок", original: "Порядок библиотеки", name: "По имени", feast: "По дню памяти", count: n => `Святых: ${n}`, smaller: "Мельче", larger: "Крупнее", share: "Поделиться", shared: "Ссылка скопирована", copy: "Копировать", copied: "Скопировано", prev: "Предыдущий святой", next: "Следующий святой", contents: "Содержание", progress: "Прогресс чтения", locale: "ru-RU" },
};
localize(words);
Object.assign(words.kmr, { days: n => `Piştî ${n} rojan`, count: n => `${n} pîroz` });
export const saintUi = language => words[language] || words.en;

export function whenLabel(info, language) {
  const w = saintUi(language);
  return info.days === 0 ? w.today : info.days === 1 ? w.tomorrow : w.days(info.days);
}

export function UpcomingSaints({ saints, language }) {
  const w = saintUi(language);
  const soon = saints.filter(a => a.icon_url)
    .map(a => ({ a, info: nextCommemoration(a.feast_en) }))
    .filter(x => x.info).sort((x, y) => x.info.days - y.info.days).slice(0, 6);
  if (!soon.length) return null;
  return <section className="saints-soon" aria-label={w.soon}>
    <h2>{w.soon}</h2>
    <ul>{soon.map(({ a, info }) => <li key={a.slug || a.id}><a href={profileHref(a)}>
      <img src={a.icon_url} alt="" width="96" height="128" loading="lazy" decoding="async" />
      <strong>{authorName(a, language)}</strong>
      <span>{whenLabel(info, language)}</span>
    </a></li>)}</ul>
  </section>;
}

export function ReadingTools({ language, title }) {
  const w = saintUi(language);
  const [scale, setScale] = useState(() => { try { return Number(localStorage.getItem("saint-text-scale")) || 1; } catch { return 1; } });
  const [shared, setShared] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    document.documentElement.style.setProperty("--saint-scale", scale);
    try { localStorage.setItem("saint-text-scale", String(scale)); } catch {}
  }, [scale]);
  useEffect(() => {
    const update = () => {
      const body = document.querySelector(".saint-profile .profile-body");
      if (!body) return setProgress(0);
      const box = body.getBoundingClientRect(), span = box.height - window.innerHeight * 0.6;
      setProgress(span <= 0 ? 0 : Math.min(1, Math.max(0, (window.innerHeight * 0.4 - box.top) / span)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title, url: location.href });
      else { await navigator.clipboard.writeText(location.href); setShared(true); setTimeout(() => setShared(false), 2500); }
    } catch {}
  }
  return <>
    <div className="saint-progress" role="progressbar" aria-label={w.progress} aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(progress * 100)}><span style={{ transform: `scaleX(${progress})` }} /></div>
    <div className="saint-reading-tools">
      <button type="button" onClick={() => setScale(s => Math.max(0.9, +(s - 0.1).toFixed(1)))} aria-label={w.smaller} disabled={scale <= 0.9}><Minus size={16} /></button>
      <span aria-hidden="true">Aa</span>
      <button type="button" onClick={() => setScale(s => Math.min(1.5, +(s + 0.1).toFixed(1)))} aria-label={w.larger} disabled={scale >= 1.5}><Plus size={16} /></button>
      <button type="button" className="saint-share" onClick={share}>{shared ? <Check size={16} /> : <Share2 size={16} />}<span role="status">{shared ? w.shared : w.share}</span></button>
    </div>
  </>;
}

export function SectionContents({ language, sections }) {
  if (sections.length < 2) return null;
  // The site routes with the URL hash, so jump by scrolling instead of linking.
  return <nav className="saint-contents" aria-label={saintUi(language).contents}>
    {sections.map(([title, id]) => <button type="button" key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>{title}</button>)}
  </nav>;
}

export function CopyButton({ language, text }) {
  const w = saintUi(language);
  const [done, setDone] = useState(false);
  return <button type="button" className="saint-copy" onClick={async () => { try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 2500); } catch {} }}>
    {done ? <Check size={15} /> : <Copy size={15} />}<span role="status">{done ? w.copied : w.copy}</span>
  </button>;
}

export function SaintNeighbours({ saints, current, language }) {
  const w = saintUi(language);
  const at = saints.findIndex(a => a.slug === current.slug);
  if (at < 0 || saints.length < 3) return null;
  const pick = step => saints[(at + step + saints.length) % saints.length];
  return <nav className="saint-neighbours" aria-label={w.next}>
    {[[w.prev, pick(-1)], [w.next, pick(1)]].map(([label, a]) => <a key={label} href={profileHref(a)}>
      {a.icon_url && <img src={a.icon_url} alt="" width="56" height="74" loading="lazy" />}
      <span><small>{label}</small><strong>{authorName(a, language) || textFor(a, "title", language)}</strong></span>
      <ArrowUpRight size={16} />
    </a>)}
  </nav>;
}
