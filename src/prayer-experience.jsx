import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, Plus, Check, X } from "lucide-react";
import { localize } from "./localize.js";
import { prayerBook } from "./prayer-book.js";
import { loadChapter } from "./scripture.js";
import "./prayer-experience.css";

const ICON = "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Christ_Icon_Sinai_6th_century.jpg/960px-Christ_Icon_Sinai_6th_century.jpg";

// Sorani wording follows the community's own Christian Kurdish dictionary.
const words = {
  en: { book: "Morning prayers", meals: "At meals", prayBook: "Pray the morning prayers", bookNote: "Order of the prayers from Fr. Madai's prayer book. English wording: a working translation. Psalm: World English Bible.", loading: "Loading the psalm…", failed: "The psalm could not be loaded. Read it in the Bible section.", verse: "Pray without ceasing.", ref: "1 Thessalonians 5:17", rule: "Your prayer rule", ruleText: "Choose prayers from the list, put them in your own order, and pray them as one rule.", add: "Add to my rule", added: "In my rule", choose: "Choose prayers", pray: "Pray my rule", hide: "Close", up: "Move up", down: "Move down", remove: "Remove", now: "Pray now", morning: "Morning", evening: "Evening", names: "The names you pray for", namesText: "Kept only on this device.", namesPlaceholder: "Write a name", namesAdd: "Add", all: "All prayers" },
  ckb: { book: "نزاکانی بەیانی", meals: "نزای سەر خوان", prayBook: "نزاکانی بەیانی بخوێنەوە", bookNote: "ڕیزبەندیی نزاکان لە کتێبی نزای باوکە مادای. باوەڕنامە و نزای خودان لە فێرزارەکییەوە وەرگیراون؛ ئەوانی تر وەرگێڕانی کاریین و پێویستیان بە پێداچوونەوە هەیە. پەسنی: Biblica® Open Kurdi Sorani، CC BY-SA 4.0.", loading: "پەسنی بار دەبێت…", failed: "پەسنی بار نەبوو. لە بەشی کتێبی پیرۆز بیخوێنەوە.", verse: "بەردەوام نوێژ بکەن.", ref: "یەکەم سالۆنیکی ٥:١٧", rule: "دەستووری نزای تۆ", ruleText: "نزاکان لە لیستەکە هەڵبژێرە، بە ڕیزبەندیی خۆت دایانبنێ و وەک یەک دەستوور بیانخوێنە.", add: "زیادی بکە بۆ دەستوورەکەم", added: "لە دەستوورەکەمدایە", choose: "نزا هەڵبژێرە", pray: "دەستوورەکەم بخوێنەوە", hide: "دایبخە", up: "بیبە سەرەوە", down: "بیبە خوارەوە", remove: "لایبە", now: "ئێستا نزا بکە", morning: "بەیانیان", evening: "ئێواران", names: "ئەو ناوانەی نزایان بۆ دەکەیت", namesText: "تەنها لەسەر ئەم ئامێرە دەمێننەوە.", namesPlaceholder: "ناوێک بنووسە", namesAdd: "زیادکردن", all: "هەموو نزاکان" },
  ka: { verse: "მოუკლებელად ილოცევდით.", ref: "1 თესალონიკელთა 5:17", rule: "შენი სალოცავი წესი", ruleText: "აირჩიეთ ლოცვები სიიდან, დაალაგეთ თქვენი რიგით და ილოცეთ ერთ წესად.", add: "წესში დამატება", added: "წესშია", choose: "ლოცვების არჩევა", pray: "ჩემი წესის ლოცვა", hide: "დახურვა", up: "ზემოთ", down: "ქვემოთ", remove: "ამოღება", now: "ილოცე ახლა", morning: "დილა", evening: "საღამო", names: "ვისთვისაც ლოცულობთ", namesText: "ინახება მხოლოდ ამ მოწყობილობაზე.", namesPlaceholder: "ჩაწერეთ სახელი", namesAdd: "დამატება", all: "ყველა ლოცვა" },
  ru: { verse: "Непрестанно молитесь.", ref: "1 Фессалоникийцам 5:17", rule: "Ваше молитвенное правило", ruleText: "Выберите молитвы из списка, расставьте их по порядку и читайте как одно правило.", add: "Добавить в моё правило", added: "В моём правиле", choose: "Выбрать молитвы", pray: "Читать моё правило", hide: "Закрыть", up: "Выше", down: "Ниже", remove: "Убрать", now: "Помолиться сейчас", morning: "Утро", evening: "Вечер", names: "Имена, за которые вы молитесь", namesText: "Хранятся только на этом устройстве.", namesPlaceholder: "Напишите имя", namesAdd: "Добавить", all: "Все молитвы" },
  kmr: { book: "Nimêjên sibehê", meals: "Li ser sifrê", prayBook: "Nimêjên sibehê bixwîne", bookNote: "Ji “Nimêjnameya mesîhîyên ortodoks”, werger ji yûnanîya kevin: K’eşîş Madaî, 2022.", loading: "Mezmûr tê barkirin…", failed: "Mezmûr nehat barkirin.", verse: "Bê rawestan nimêj bikin.", ref: "1 Selanîkî 5:17", rule: "Rêzika nimêja te", ruleText: "Nimêjan ji lîsteyê hilbijêre, bi rêza xwe deyne û wek rêzikekê bixwîne.", add: "Li rêzika min zêde bike", added: "Di rêzika min da ye", choose: "Nimêjan hilbijêre", pray: "Rêzika min bixwîne", hide: "Bigire", up: "Bibe jor", down: "Bibe jêr", remove: "Rake", now: "Niha nimêj bike", morning: "Sibeh", evening: "Êvar", names: "Navên ku tu ji bo wan nimêj dikî", namesText: "Tenê li ser vê amûrê dimînin.", namesPlaceholder: "Navekî binivîse", namesAdd: "Zêde bike", all: "Hemû nimêj" },
};
localize(words);
export const prayerWords = (language) => words[language] || words.en;

// A list kept in this browser and shared by every part of the page.
function useStored(key) {
  const read = () => { try { const value = JSON.parse(localStorage.getItem(key)); return Array.isArray(value) ? value.filter((x) => typeof x === "string") : []; } catch { return []; } };
  const [list, setList] = useState(read);
  useEffect(() => {
    const update = () => setList(read());
    window.addEventListener(`stored:${key}`, update);
    return () => window.removeEventListener(`stored:${key}`, update);
  }, [key]);
  const save = (next) => {
    setList(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { return; }
    window.dispatchEvent(new Event(`stored:${key}`));
  };
  return [list, save];
}
const ruleKey = (language) => `prayer-rule:${language === "ru" ? "ru" : "main"}`;

export function RuleToggle({ id, language }) {
  const w = prayerWords(language);
  const [rule, save] = useStored(ruleKey(language));
  const inRule = rule.includes(String(id));
  return <button type="button" className="rule-toggle" aria-pressed={inRule}
    onClick={() => save(inRule ? rule.filter((x) => x !== String(id)) : [...rule, String(id)])}>
    {inRule ? <Check size={17} /> : <Plus size={17} />}{inRule ? w.added : w.add}
  </button>;
}

export function PrayerHero({ title, language }) {
  const w = prayerWords(language);
  return <header className="prayer-hero">
    <img src={ICON} alt="" referrerPolicy="no-referrer" onError={(e) => e.currentTarget.remove()} />
    <div>
      <h1>{title}</h1>
      <blockquote>{w.verse}</blockquote>
      <cite>{w.ref}</cite>
    </div>
  </header>;
}

// Psalm 50 in the Church's numbering is Psalm 51 in the Bibles the site reads from.
function usePsalm(language, needed) {
  const [state, setState] = useState({ language: "", text: "", failed: false });
  const translation = language === "ckb" ? "ckb_bib" : "eng_webu";
  useEffect(() => {
    if (!needed) return;
    const control = new AbortController();
    loadChapter({ translation, book: "PSA", chapter: 51 }, { signal: control.signal })
      .then(({ data }) => setState({ language, failed: false, text: data.chapter.content.filter((row) => row.type === "verse").map((row) => row.text.replace(/\n/g, " ")).join("\n\n") }))
      .catch(() => { if (!control.signal.aborted) setState({ language, text: "", failed: true }); });
    return () => control.abort();
  }, [language, needed, translation]);
  return state.language === language ? state : { text: "", failed: false };
}

// prayers: [{ id, title, text, when }] where when is "morning", "evening" or "".
export function PrayerHub({ language, prayers: published }) {
  const w = prayerWords(language);
  const [rule, saveRule] = useStored(ruleKey(language));
  const [names, saveNames] = useStored("prayer-names");
  const [praying, setPraying] = useState(false);
  const [name, setName] = useState("");
  const [open, setOpen] = useState("");
  const [reading, setReading] = useState("");
  const book = prayerBook[language];
  const psalm = usePsalm(language, Boolean(book) && language !== "kmr" && (reading === "morning" || rule.includes("book-psalm")));
  const fromBook = (rows) => rows.map((row) => ({ ...row, id: `book-${row.id}`, text: row.text || psalm.text || (psalm.failed ? w.failed : w.loading) }));
  const morning = book ? fromBook(book.morning) : [];
  const meals = book ? fromBook(book.meals) : [];
  const prayers = [...morning, ...meals, ...published];
  const chosen = rule.map((id) => prayers.find((p) => String(p.id) === id)).filter(Boolean);
  const moments = ["morning", "evening"].map((when) => ({ when, prayer: when === "morning" && book ? null : prayers.find((p) => p.when === when) })).filter((m) => m.prayer);
  // Before the afternoon the morning prayer comes first, after it the evening one.
  if (new Date().getHours() >= 14) moments.reverse();
  const move = (index, step) => {
    const next = chosen.map((p) => String(p.id));
    [next[index], next[index + step]] = [next[index + step], next[index]];
    saveRule(next);
  };
  return <div className="prayer-hub">
    {book && <section className="prayer-book">
      {[["morning", w.book, morning], ["meals", w.meals, meals]].map(([key, heading, rows]) => <div key={key} className={`prayer-now-card is-${key}`}>
        <button type="button" aria-expanded={reading === key} onClick={() => setReading(reading === key ? "" : key)}>
          <span>{heading}</span><ChevronDown size={19} />
        </button>
        {reading === key && <div className="prayer-sequence">
          {rows.map((p) => <article key={p.id}><h3>{p.title}</h3><p className="editorial-verbatim">{p.text}</p><RuleToggle id={p.id} language={language} /></article>)}
          <small>{w.bookNote}</small>
        </div>}
      </div>)}
    </section>}

    <section className="prayer-rule">
      <h2>{w.rule}</h2>
      <p>{w.ruleText}</p>
      {chosen.length > 0 && <ol>{chosen.map((p, index) => <li key={p.id}>
        <span>{p.title}</span>
        <button type="button" disabled={index === 0} onClick={() => move(index, -1)} aria-label={`${w.up}: ${p.title}`}><ArrowUp size={16} /></button>
        <button type="button" disabled={index === chosen.length - 1} onClick={() => move(index, 1)} aria-label={`${w.down}: ${p.title}`}><ArrowDown size={16} /></button>
        <button type="button" onClick={() => saveRule(rule.filter((x) => x !== String(p.id)))} aria-label={`${w.remove}: ${p.title}`}><X size={16} /></button>
      </li>)}</ol>}
      {chosen.length > 0
        ? <button type="button" className="prayer-main-button" aria-expanded={praying} onClick={() => setPraying(!praying)}>{praying ? w.hide : w.pray}</button>
        : <button type="button" className="prayer-main-button" onClick={() => document.getElementById("all-prayers")?.scrollIntoView({ behavior: "smooth" })}>{w.choose}</button>}
      {praying && chosen.map((p) => <article key={p.id}><h3>{p.title}</h3><p className="editorial-verbatim">{p.text}</p></article>)}
    </section>

    {moments.length > 0 && <section>
      <h2>{w.now}</h2>
      <div className="prayer-now">{moments.map(({ when, prayer }) => <div key={when} className={`prayer-now-card is-${when}`}>
        <button type="button" aria-expanded={open === when} onClick={() => setOpen(open === when ? "" : when)}>
          <span><small>{w[when]}</small>{prayer.title}</span><ChevronDown size={19} />
        </button>
        {open === when && <p className="editorial-verbatim">{prayer.text}</p>}
      </div>)}</div>
    </section>}

    <section className="prayer-names">
      <h2>{w.names}</h2>
      <p>{w.namesText}</p>
      <form onSubmit={(e) => { e.preventDefault(); const value = name.trim(); if (value && !names.includes(value)) saveNames([...names, value]); setName(""); }}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder={w.namesPlaceholder} aria-label={w.namesPlaceholder} maxLength={60} />
        <button type="submit">{w.namesAdd}</button>
      </form>
      {names.length > 0 && <ul>{names.map((value) => <li key={value}><bdi>{value}</bdi>
        <button type="button" onClick={() => saveNames(names.filter((x) => x !== value))} aria-label={`${w.remove}: ${value}`}><X size={15} /></button>
      </li>)}</ul>}
    </section>
    <h2 id="all-prayers" className="prayer-all-title">{w.all}</h2>
  </div>;
}
