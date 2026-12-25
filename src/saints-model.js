// Pure helpers for the saints library. Nothing here changes a saint's text.
import { churchTime, todayUTC, OLD_CALENDAR_OFFSET } from "./church-calendar.js";
const DAY = 86400000;
const months = ["january","february","march","april","may","june","july","august","september","october","november","december"];

// First fixed date in a feast field ("13 November", "November 13; also …"), or null.
export function feastDate(feast) {
  const text = String(feast || "").toLowerCase();
  const names = months.join("|");
  const match = text.match(new RegExp(`\\b(\\d{1,2})\\s+(${names})\\b|\\b(${names})\\s+(\\d{1,2})\\b`));
  if (!match) return null;
  const month = months.indexOf(match[2] || match[3]) + 1, day = Number(match[1] || match[4]);
  return day >= 1 && day <= 31 ? { month, day } : null;
}

// The next civil day on which a church-calendar date falls, and how far off it is.
export function nextCommemoration(feast, now = new Date()) {
  const date = feastDate(feast);
  if (!date) return null;
  const today = todayUTC(now), year = new Date(churchTime(today)).getUTCFullYear();
  for (const y of [year, year + 1]) {
    const time = Date.UTC(y, date.month - 1, date.day) + OLD_CALENDAR_OFFSET * DAY;
    if (time >= today) return { time, days: Math.round((time - today) / DAY) };
  }
  return null;
}

export function sortSaints(rows, order, nameOf, now = new Date()) {
  const byName = (a, b) => nameOf(a).localeCompare(nameOf(b));
  if (order === "name") return [...rows].sort(byName);
  if (order === "feast") {
    const days = a => nextCommemoration(a.feast_en, now)?.days ?? Infinity;
    return [...rows].sort((a, b) => (days(a) === days(b) ? byName(a, b) : days(a) - days(b)));
  }
  return rows;
}

// Break a very long paragraph at sentence ends so it can be read on a phone.
export function readingParagraphs(text, size = 520) {
  return String(text || "").split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).flatMap(paragraph => {
    if (paragraph.length <= size * 1.4) return [paragraph];
    const parts = paragraph.split(/(?<=[.!?؟][»”"']?)\s+(?=[\p{L}«“"])/u);
    const out = [];
    for (const part of parts) {
      const last = out[out.length - 1];
      // Never split after an initial or abbreviation such as "St." or "c."
      if (last && (last.length < size || /(^|\s)\p{L}{1,2}\.$/u.test(last))) out[out.length - 1] = `${last} ${part}`;
      else out.push(part);
    }
    return out;
  });
}
