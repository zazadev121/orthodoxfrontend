const f = (sort, rankCkb, rankEn, bornCkb, bornEn, image) => ({ sort, rank: { ckb: rankCkb, en: rankEn }, born: { ckb: bornCkb, en: bornEn }, image });
// Ancient birth years are approximate; no day of birth is known for them.
export const fatherInfo = {
  anthony: f(1, "باوکی تاکمەندان", "Father of monks", "نزیکەی ٢٥١", "c. 251", "/icons/anthony.webp"),
  athanasius: f(2, "سەرچاودێری ئەسکەندەریە", "Archbishop of Alexandria", "نزیکەی ٢٩٧", "c. 297", "/icons/athanasius.webp"),
  ephrem: f(3, "شەماس و سروودنووس", "Deacon and hymn writer", "نزیکەی ٣٠٦", "c. 306", "/icons/ephrem.webp"),
  basil: f(4, "سەرچاودێری قەیسەریە", "Archbishop of Caesarea", "نزیکەی ٣٣٠", "c. 330", "/icons/basil.webp"),
  "gregory-theologian": f(5, "سەرچاودێری قوستەنتینیە", "Archbishop of Constantinople", "نزیکەی ٣٢٩", "c. 329", "/icons/gregory-theologian.webp"),
  "gregory-nyssa": f(6, "چاودێری نیسا", "Bishop of Nyssa", "نزیکەی ٣٣٥", "c. 335", "/icons/gregory-nyssa.webp"),
  chrysostom: f(7, "سەرچاودێری قوستەنتینیە", "Archbishop of Constantinople", "نزیکەی ٣٤٧", "c. 347", "/icons/chrysostom.webp"),
  climacus: f(8, "تاکمەند و سەرۆکی دێری سینا", "Abbot of Sinai", "نزیکەی ٥٧٩", "c. 579"),
  maximus: f(9, "تاکمەند و دانپێدەر", "Monk and confessor", "نزیکەی ٥٨٠", "c. 580", "/icons/maximus.webp"),
  isaac: f(10, "چاودێری نەینەوا و تاکمەند", "Bishop of Nineveh and monk", "سەدەی حەوتەم", "7th century", "/icons/isaac.webp"),
  damascus: f(11, "قەشە و تاکمەند", "Priest and monk", "نزیکەی ٦٧٥", "c. 675", "https://commons.wikimedia.org/wiki/Special:FilePath/John_Damascus_(arabic_icon).gif"),
  paisios: f(12, "تاکمەندی چیای ئاتۆس", "Monk of Mount Athos", "٢٥ی تەمووزی ١٩٢٤", "25 July 1924", "/icons/paisios.webp"),
};

export function fatherKey(author, quote) {
  const slug = author?.slug || author?.id || "";
  const name = [author?.name_en, author?.name_ckb, quote.father].join(" ").toLowerCase();
  if (name.includes("climacus") || name.includes("کلیماکۆس")) return "climacus";
  if (name.includes("damascus") || name.includes("دیمەشقی")) return "damascus";
  return slug || quote.father;
}

export const legend = [
  { kind: "danger", ckb: "گووناح و لاڕێ", en: "Sin and error" },
  { kind: "glory", ckb: "شکۆی خودا", en: "God's glory" },
  { kind: "virtue", ckb: "چاکە و تۆبە", en: "Virtue and repentance" },
  { kind: "ask", ckb: "پرسیار", en: "Question" },
];

// Word stems; a match colours the whole word it starts.
const words = {
  danger: ["گوناه", "گووناح", "دووژمن", "دوژمن", "شەیتان", "تەڵان", "لاڕێ", "ئاژاوە", "کەمتەرخەم", "بێهیوا", "ڕق", "کینە", "بێهوودە", "پڕوپووچ", "sin", "enemy", "enemies", "heresy", "snare", "enmity", "despair", "troublemaker", "careless", "vain"],
  glory: ["خودا", "یەزدان", "مەسیح", "یەشوا", "عیمانوێل", "ڕۆحی پیرۆز", "ڕەوانی پیرۆز", "کتێبی پیرۆز", "بەهەشت", "ئاسمان", "God", "Christ", "Jesus", "Immanuel", "Holy Spirit", "Scripture", "paradise", "heaven"],
  virtue: ["تۆبە", "بێفیز", "ملکەچ", "خاکەڕا", "ئاشتی", "خۆشەویست", "لێخۆش", "لێبورد", "بەزەیی", "ڕەحم", "بێدەنگ", "هیوا", "repent", "humil", "humble", "contrite", "peace", "love", "forgiv", "mercy", "silence", "hope"],
};
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const pattern = new RegExp(
  "(?<![\\p{L}\\p{M}])(?:" + Object.entries(words).map(([kind, list]) =>
    `(?<${kind}>(?:${list.map((w) => escape(w) + (w === "sin" ? "(?:s|ful|ner|ners)?(?![\\p{L}])" : "")).join("|")})[\\p{L}\\p{M}\\u200c]*)`).join("|") + ")",
  "giu",
);

export function colorQuote(text = "") {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const kind = Object.keys(words).find((k) => match.groups[k] !== undefined);
    if (match.index > last) parts.push({ text: text.slice(last, match.index) });
    parts.push({ text: match[0], kind });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  // A saying that opens with a question is shown in yellow.
  const opening = text.replace(/^[\s"“”«»❝❞]+/, "").split(/(?<=[.!?؟])/)[0] || "";
  const question = (/[?؟]\s*$/.test(opening) && !opening.includes(":")) || /^(چ |کێ |بۆچی |چۆن |ئایا |What |Who |Why |How )/.test(opening);
  return { question, parts };
}
