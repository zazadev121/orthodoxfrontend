import { documentRows } from "./translation-document.js";
import { kurmanjiExtra } from "./kurmanji-extra.js";

export const translationKey = value => String(value)
  .replace(/\u2019/g, "'")
  .replace(/\b(Rum|Eastern)[ -]+(?=Orthodox)/gi, "")
  .replace(/[\s.…:!]+$/, "")
  .trim()
  .toLowerCase();

const extra = new Map(Object.entries(kurmanjiExtra).map(([en, kmr]) => [translationKey(en), kmr]));
const column = { ru: 0, kmr: 1 };

function lookup(english, language) {
  const key = translationKey(english);
  return documentRows[key]?.[column[language]] || (language === "kmr" ? extra.get(key) : undefined);
}

// Walks an English word table. The owner's document wins, then what the table already had, then English.
export function translated(english, language, existing) {
  if (typeof english === "string") return lookup(english, language) ?? existing ?? english;
  if (Array.isArray(english)) return english.map((item, i) => translated(item, language, existing?.[i]));
  if (english && typeof english === "object") {
    return { ...existing, ...Object.fromEntries(Object.entries(english).map(([key, item]) => [key, translated(item, language, existing?.[key])])) };
  }
  return existing ?? english;
}

// Adds Kurmanji to a { en, ... } word table and applies the document's Russian wording.
export function localize(table) {
  table.kmr = translated(table.en, "kmr", table.kmr);
  if (table.ru) table.ru = translated(table.en, "ru", table.ru);
  return table;
}

let known;
// True when the text is one of the repository's own Kurmanji translations.
export function isKurmanjiTranslation(value) {
  known ??= new Set([...Object.values(documentRows).map(row => row[column.kmr]), ...extra.values()].filter(Boolean));
  return known.has(value);
}

// The admin panel still holds older Kurmanji (and English copies), so for Kurmanji
// the newer translation wins. Admin text is used only where the site has none.
export const adminWord = (language, stored, ours) =>
  language === "kmr" && (!String(stored ?? "").trim() || isKurmanjiTranslation(ours)) ? undefined : stored;
