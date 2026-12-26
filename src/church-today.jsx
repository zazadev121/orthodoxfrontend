import { localize } from "./localize.js";
import React, { useEffect, useState } from "react";
import { churchTime, dayInfo, todayUTC, upcomingFeasts } from "./church-calendar.js";
import { formatDay } from "./local-date.js";

const copy = {
  en: { title: "Church calendar", next: "Coming feasts", none: "A day of the Church year", old: "Old calendar", note: "Fasting practice varies. Ask your priest." },
  ckb: { title: "ڕۆژژمێری کڵێسا", next: "جەژنەکانی داهاتوو", none: "ڕۆژێک لە ساڵی کڵێسا", old: "ڕۆژژمێری کۆن", note: "شێوازی ڕۆژووگرتن جیاوازە. لە قەشەکەت بپرسە." },
  ka: { title: "საეკლესიო კალენდარი", next: "მომავალი დღესასწაულები", none: "საეკლესიო წლის დღე", old: "ძველი სტილით", note: "მარხვის წესი განსხვავდება. ჰკითხეთ მოძღვარს." },
  ru: { title: "Церковный календарь", next: "Ближайшие праздники", none: "День церковного года", old: "По старому стилю", note: "Практика поста различается. Спросите священника." },
};
localize(copy);

export function ChurchToday({ language }) {
  const w = copy[language] || copy.en;
  const [day, setDay] = useState(() => todayUTC());
  useEffect(() => {
    const update = () => setDay(todayUTC());
    const timer = setInterval(update, 60000);
    document.addEventListener("visibilitychange", update);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", update); };
  }, []);
  const format = (time, options) => formatDay(time, language, options);
  const today = dayInfo(day, language);
  return <section className={`church-today${today.feasts.length ? " is-feast" : ""}`} aria-label={w.title}>
    <p className="church-today-date">{format(day, { weekday: "long", day: "numeric", month: "long" })}</p>
    <p className="church-today-date">{w.old}: {format(churchTime(day), { day: "numeric", month: "long" })}</p>
    <h2>{today.feasts.join(" · ") || w.none}</h2>
    <p className={`church-today-fast fast-${today.fast}`}>{today.fastLabel}</p>
    <details>
      <summary>{w.next}</summary>
      <ol>{upcomingFeasts(day, language).map(item => <li key={item.time}>
        <time dateTime={new Date(item.time).toISOString().slice(0, 10)}>{format(item.time, { day: "numeric", month: "short" })}</time>
        <span>{item.feasts.join(" · ")}</span>
      </li>)}</ol>
      <small>{w.note}</small>
    </details>
  </section>;
}
