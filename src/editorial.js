import { translated } from "./localize.js";
import { localizedSaintName, validLanguageText } from "./localized-saint-names.js";
import { russianSaintNames, russianSaintSummaries } from "./russian-copy.js";
// Exact legacy-name corrections; subsequent owner edits take precedence.
const correctedSoraniNames = new Map([
  [
    "پایەپیرۆز ماکسیمی دانپێدەر",
    "پایەپیرۆز ماکسیموسی دانپێدەر"
  ],
  [
    "پایەپیرۆز پۆڵسی نێردراو",
    "پایەپیرۆز پۆڵۆسی نێردراو"
  ],
  [
    "پایەپیرۆز تۆمای نێردراو",
    "پایەپیرۆز تۆماسی نێردراو"
  ],
  [
    "پایەپیرۆز ئیگناتیۆسی خوداهەڵگری ئەنتاکیا",
    "پایەپیرۆز ئیگناتیۆسی ئەنتاکیا (تێئۆفۆرۆس)"
  ]
]);
function correctedSoraniName(value) { return correctedSoraniNames.get(value) || value; }
export function searchKey(value = "") {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}
export function matchesAuthor(author, query) {
  const key = searchKey(query);
  if (!key) return true;
  const text = searchKey(
    [
      ...["name", "title", "position"].flatMap((base) =>
        ["en", "ckb", "kmr", "ka", "ru"].map((lang) => author[`${base}_${lang}`] || ""),
      ),
      correctedSoraniName(author.name_ckb || ""),
      ...["en","ckb","ka","ru"].map(lang=>authorName(author,lang)),
      ...(author.aliases || []),
    ].join(" "),
  );
  return (
    text.includes(key) ||
    text.replaceAll(" ", "").includes(key.replaceAll(" ", ""))
  );
}
export function authorName(author, language = "en") {
  if (language === "ckb" && validLanguageText(author?.name_ckb,language)) return correctedSoraniName(author.name_ckb);
  return localizedSaintName(author,language);
}
export function textFor(row, base, language) {
  const value = row?.[`${base}_${language}`];
  if (["title","position","feast","summary"].includes(base) && value && !validLanguageText(value,language)) return "";
  if (value) return value;
  const english = row?.[`${base}_en`];
  const fromDocument = english && (language === "kmr" || language === "ru") ? translated(english, language, "") : "";
  return (fromDocument !== english && fromDocument) || (language === "ru" ? russianSaintSummaries[row?.name_en]?.[base] : undefined) || "";
}
export function profileHref(author) {
  return `#saint?id=${encodeURIComponent(author.slug || author.id)}`;
}
export function mergeWords(base, blocks, prefix, language) {
  const index = new Map(
    blocks.filter((row) => row.published).map((row) => [row.key, row]),
  );
  function walk(value, path) {
    if (Array.isArray(value))
      return value.map((entry, i) => walk(entry, `${path}.${i}`));
    if (value && typeof value === "object")
      return Object.fromEntries(
        Object.entries(value).map(([key, entry]) => [
          key,
          walk(entry, `${path}.${key}`),
        ]),
      );
    const row = index.get(path);
    let translated=row?.[`text_${language}`];
    if (language === "kmr" && !String(translated || "").trim()) translated = undefined;
    return typeof value==="string" && value && typeof translated==="string" && translated && !validLanguageText(translated,language) && validLanguageText(value,language) ? value : translated ?? value;
  }
  return walk(base, prefix);
}

export function metadataFor(row, field, language) {
  return language === "ka" ? (row?.[`${field}_ka`] || "") : (row?.[field] || "");
}
export function localizedError(error, language) {
  if (/failed to fetch|networkerror|load failed/i.test(error?.message || "")) {
    const offline = {
      en: "Could not connect. Check your internet and try again.",
      ckb: "پەیوەندی نەکرا. ئینتەرنێتەکەت بپشکنە و دووبارە هەوڵ بدەوە.",
      ru: "Не удалось подключиться. Проверьте интернет и попробуйте ещё раз.",
    };
    if (offline[language]) return offline[language];
  }
  if (language !== "ka") return error?.message || String(error || "");
  const messages = {
    AUTHOR_NOT_FOUND: "არჩეული ავტორი ვერ მოიძებნა ან არქივშია გადატანილი.",
    DUPLICATE_RECORD: "ასეთი ჩანაწერი უკვე არსებობს. შეცვალეთ არსებული ჩანაწერი.",
    PASSAGE_VERIFICATION_UNAVAILABLE: "ბიბლიური ადგილის გადამოწმება ვერ მოხერხდა. ტექსტი არ შეცვლილა. ხელახლა სცადეთ.",
    CMS_MIGRATION_REQUIRED: "შინაარსის მართვის სისტემა დროებით მიუწვდომელია.",
    EDITORIAL_CONFLICT: "ჩანაწერი სხვა სესიაში შეიცვალა. შეინახეთ თქვენი ტექსტის ასლი და განაახლეთ გვერდი.",
  };
  return messages[error?.code] || (error?.status === 401 ? "ამ მოქმედებისთვის საჭიროა ანგარიშში შესვლა." : "მოთხოვნა ვერ შესრულდა. ხელახლა სცადეთ.");
}

// Hide an epithet that the saint's name already contains ("Saint Basil the Great" / "the Great").
export function subtitleFor(row, base, language) {
  const value = textFor(row, base, language);
  const bare = searchKey(value);
  return bare && searchKey(authorName(row, language)).includes(bare) ? "" : value;
}
