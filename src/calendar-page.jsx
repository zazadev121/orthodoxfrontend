import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { churchTime, dayInfo, todayUTC } from "./church-calendar.js";
import { formatDay } from "./local-date.js";
import { localize } from "./localize.js";
import "./calendar-page.css";

const words = {
  en: { title: "Church calendar", old: "Old calendar", previous: "Previous month", next: "Next month", none: "No great feast", feasts: "Feasts this month", note: "Fasting practice varies. Ask your priest.", legend: "Fast day", feast: "Feast" },
  ckb: { title: "ڕۆژژمێری کڵێسا", old: "ڕۆژژمێری کۆن", previous: "مانگی پێشوو", next: "مانگی داهاتوو", none: "جەژنی گەورە نییە", feasts: "جەژنەکانی ئەم مانگە", note: "شێوازی ڕۆژووگرتن جیاوازە. لە قەشەکەت بپرسە.", legend: "ڕۆژی ڕۆژوو", feast: "جەژن" },
  ka: { title: "საეკლესიო კალენდარი", old: "ძველი სტილით", previous: "წინა თვე", next: "შემდეგი თვე", none: "დიდი დღესასწაული არ არის", feasts: "ამ თვის დღესასწაულები", note: "მარხვის წესი განსხვავდება. ჰკითხეთ მოძღვარს.", legend: "მარხვის დღე", feast: "დღესასწაული" },
  ru: { title: "Церковный календарь", old: "По старому стилю", previous: "Предыдущий месяц", next: "Следующий месяц", none: "Великого праздника нет", feasts: "Праздники этого месяца", note: "Практика поста различается. Спросите священника.", legend: "Постный день", feast: "Праздник" },
  kmr: { title: "Salnameya Kilîseyê", old: "Salnameya kevn", previous: "Meha berê", next: "Meha pêş", none: "Cejna mezin tune", feasts: "Cejnên vê mehê", note: "Rêbaza rojîyê cuda ye. Ji keşîşê xwe bipirse.", legend: "Roja rojîyê", feast: "Cejn" },
};
localize(words);
const DAY = 86400000;
// Sunday first.
const shortDays = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  ckb: ["١ش", "٢ش", "٣ش", "٤ش", "٥ش", "هەینی", "شەممە"],
  ka: ["კვი", "ორშ", "სამ", "ოთხ", "ხუთ", "პარ", "შაბ"],
  ru: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
  kmr: ["Yek", "Du", "Sê", "Çar", "Pênc", "În", "Şem"],
};

export default function CalendarPage({ language }) {
  const w = words[language] || words.en;
  const today = todayUTC();
  const [selected, setSelected] = useState(today);
  const chosen = new Date(selected);
  const year = chosen.getUTCFullYear(), month = chosen.getUTCMonth();
  const first = Date.UTC(year, month, 1);
  const length = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const days = Array.from({ length }, (_, i) => dayInfo(first + i * DAY, language));
  // Weeks start on Sunday.
  const blanks = new Date(first).getUTCDay();
  const weekdays = shortDays[language] || shortDays.en;
  const info = dayInfo(selected, language);
  const move = (step) => setSelected(Date.UTC(year, month + step, 1));
  const monthName = formatDay(first, language, { day: "numeric", month: "long", year: "numeric" }).replace(/^1(ی)?\s+/, "");
  const feastDays = days.filter((day) => day.feasts.length);
  return (
    <section className="page calendar-page">
      <h1>{w.title}</h1>
      <div className="calendar-month">
        <button type="button" onClick={() => move(-1)} aria-label={w.previous}><ChevronLeft size={20} /></button>
        <h2 aria-live="polite">{monthName}</h2>
        <button type="button" onClick={() => move(1)} aria-label={w.next}><ChevronRight size={20} /></button>
      </div>
      <div className="calendar-grid">
        {weekdays.map((name, i) => <span key={i} className="calendar-weekday">{name}</span>)}
        {Array.from({ length: blanks }, (_, i) => <span key={`blank-${i}`} />)}
        {days.map((day) => (
          <button key={day.time} type="button" onClick={() => setSelected(day.time)} aria-pressed={day.time === selected}
            aria-label={[formatDay(day.time, language, { day: "numeric", month: "long" }), ...day.feasts, day.fastLabel].join(", ")}
            className={[day.feasts.length && "has-feast", day.fast !== "free" && "is-fast", day.time === today && "is-today"].filter(Boolean).join(" ")}>
            <b>{new Date(day.time).getUTCDate()}</b>
            <small>{new Date(churchTime(day.time)).getUTCDate()}</small>
          </button>
        ))}
      </div>
      <p className="calendar-legend"><span className="key-feast">{w.feast}</span><span className="key-fast">{w.legend}</span></p>
      <div className="calendar-detail">
        <p>{formatDay(selected, language, { weekday: "long", day: "numeric", month: "long" })}</p>
        <p>{w.old}: {formatDay(churchTime(selected), language, { day: "numeric", month: "long" })}</p>
        <h3>{info.feasts.join(" · ") || w.none}</h3>
        <p>{info.fastLabel}</p>
      </div>
      {feastDays.length > 0 && <>
        <h2 className="calendar-list-title">{w.feasts}</h2>
        <ul className="calendar-list">{feastDays.map((day) => (
          <li key={day.time}><button type="button" onClick={() => setSelected(day.time)}>
            <span>{formatDay(day.time, language, { day: "numeric", month: "long" })}</span><strong>{day.feasts.join(" · ")}</strong>
          </button></li>
        ))}</ul>
      </>}
      <p className="calendar-note">{w.note}</p>
    </section>
  );
}
