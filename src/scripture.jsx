import { localize } from "./localize.js";
import { forgetPlace, keepPlace, readPlace } from "./resume-place.js";
import { WelcomeBack } from "./welcome-back.jsx";
import { formatDay } from "./local-date.js";
import { swipeDirection } from "./bible-gestures.js";
import {copyVerseText,verseCopyWords} from "./verse-copy.js";
import {RecordingPlayer} from "./recording-player.jsx";
import {verseAudio} from "./recordings.js";
import React, { useEffect, useState, useRef } from "react";
import {
  useEditorial,
  useEditorialResource,
  useEditorialWords,
} from "./editorial-context.jsx";
import { VerseExplanations, VerseFathers, BibleRevision } from "./bible-editorial.jsx";
import { verseCommentarySources } from "./patristic-sources.js";
import {
  BookOpen,
  Copy,
  Check,
  ChevronDown,
  Search,
  X,
  Sunrise,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  LoaderCircle,
} from "lucide-react";
import {
  scriptureEditions,
  defaultEdition,
  editionFor,
  dailyVerseForDate,
  localDateKey,
  normalizeReading,
  readingFromLocation,
  readingHref,
  adjacentReading,
  loadChapter,
} from "./scripture.js";

function Attribution({ edition, language, compact = false }) {
  if (edition.id === "ru_rst") return <div className="scripture-attribution" lang="ru" dir="ltr">Синодальный перевод · Общественное достояние</div>;
  return (
    <div
      className={`scripture-attribution${compact ? " compact" : ""}`}
      lang="en"
      dir="ltr"
    >
      {edition.language === "ka" ? (<span>{language === "ka" ? "ძველი ქართული ახალი აღთქმა · ისტორიული ტექსტი · საჯარო საკუთრება. ციფრული წყარო: pumenis/random-access-ogb (MIT)." : "Old Georgian New Testament · Historical public-domain text · Digital source: pumenis/random-access-ogb (MIT)."}</span>) : edition.language === "ckb" ? (
        <>
          <span>Biblica® Open Kurdi Sorani Standard Version™</span>
          <span>Copyright © 1998, 2011, 2016, 2020 by Biblica, Inc.</span>
          {!compact && (
            <span>
              “Biblica” is a trademark registered in the United States Patent
              and Trademark Office by Biblica, Inc. Used with permission.
            </span>
          )}
          <a
            href="https://creativecommons.org/licenses/by-sa/4.0/"
            target="_blank"
            rel="noreferrer"
          >
            CC BY-SA 4.0
          </a>
        </>
      ) : (
        <span>{language === "ka" ? "მსოფლიო ინგლისური ბიბლიის განახლებული გამოცემა · საჯარო საკუთრება" : "World English Bible Updated · Public domain"}</span>
      )}
      {!compact && (
        <span>
          <a href={edition.licenseUrl} target="_blank" rel="noreferrer">
            {language === "ka" ? "წყარო და ლიცენზია" : "Source & license"}
          </a>{" "}
          · {edition.language === "ka" ? "pumenis/random-access-ogb" : language === "ka" ? "ტექსტის მომწოდებელი: AO Lab / eBible.org" : "Text supplied by AO Lab / eBible.org"}
        </span>
      )}
    </div>
  );
}
export function DailyVerse({ t, language, compact = false }) {
  const cms = useEditorial();
  const [date, setDate] = useState(() => new Date());
  const [translation, setTranslation] = useState(
    () => defaultEdition(language).id,
  );
  useEffect(() => setTranslation(defaultEdition(language).id), [language]);
  useEffect(() => {
    const refresh = () => setDate(new Date());
    const timer = setInterval(refresh, 30000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  const edition = editionFor(translation);
  const custom = useEditorialResource(
    `/bible/daily?date=${localDateKey(date)}&edition=${translation}`,
    { enabled: cms.ready === true },
  );
  const chosen = custom.data?.item;
  const verse = chosen
    ? {
        book: chosen.book,
        chapter: chosen.chapter,
        verse: chosen.verse_start,
        text: chosen.text,
      }
    : dailyVerseForDate(edition, date);
  const available = scriptureEditions.filter(
    (e) => e.id === "ru_rst" || !cms.ready || cms.editions.some((setting) => setting.id === e.id),
  );
  useEffect(() => {
    if (
      cms.ready &&
      available.length &&
      !available.some((e) => e.id === translation)
    )
      setTranslation(available[0].id);
  }, [cms.ready, cms.editions, translation]);
  const book = edition.books.find((b) => b.id === verse.book);
  const soraniDate = language === "ckb"
    ? `${String(date.getDate()).replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[digit])}ی ${["کانوونی دووەم", "شوبات", "ئازار", "نیسان", "ئایار", "حوزەیران", "تەمووز", "ئاب", "ئەیلوول", "تشرینی یەکەم", "تشرینی دووەم", "کانوونی یەکەم"][date.getMonth()]} ${String(date.getFullYear()).replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[digit])}`
    : null;
  if (cms.ready && !available.length) return null;
  return (
    <section className="daily-verse" aria-labelledby="daily-title">
      <div className="daily-topline">
        <span className="eyebrow" id="daily-title">
          <Sunrise size={18} />
          {t.dailyVerse}
        </span>
        <time dateTime={localDateKey(date)}>
          {soraniDate || (language === "ka" || language === "kmr" ? formatDay(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()), language, { day: "numeric", month: "long", year: "numeric" }) : date.toLocaleDateString(
            language === "ka" ? "ka-GE" : language === "ru" ? "ru-RU" : language === "en" ? "en-GB" : language === "ckb" ? "ckb" : "ku",
            { day: "numeric", month: "long", year: "numeric" },
          ))}
        </time>
      </div>
      <blockquote dir={edition.direction} lang={edition.language}>
        {verse.text}
      </blockquote>
      <div className="daily-bottomline">
        <span
          className="daily-reference"
          dir={edition.direction}
          lang={edition.language}
        >
          {chosen ? (
            language === "ka" ? chosen.reference_ka || `${cms.text(`bible.book.${book.id}`, "ka", book.name)} ${chosen.chapter}:${chosen.verse_start}` : chosen.reference
          ) : (
            <>
              {cms.text(`bible.book.${book.id}`, edition.language, book.name)}{" "}
              <bdi>
                {verse.chapter}:{verse.verse}
              </bdi>
            </>
          )}
        </span>
        <a className="text-link" href={readingHref({ translation, ...verse })}>
          {t.readChapter}
          <ArrowUpRight size={16} />
        </a>
      </div>
      {compact && <details className="daily-options"><summary>{t.dailyTranslation}</summary><DailyVerseOptions t={t} language={language} translation={translation} setTranslation={setTranslation} available={available} cms={cms} edition={edition} /></details>}
      {!compact && <DailyVerseOptions t={t} language={language} translation={translation} setTranslation={setTranslation} available={available} cms={cms} edition={edition} />}
    </section>
  );
}
function DailyVerseOptions({t,language,translation,setTranslation,available,cms,edition}) {
  return <>
      <div className="daily-meta">
        <select
          aria-label={t.dailyTranslation}
          value={translation}
          onChange={(e) => setTranslation(e.target.value)}
        >
          {available.map((edition) => (
            <option key={edition.id} value={edition.id}>
              {edition.id === "ru_rst" ? "Русский · Синодальный перевод" : cms.ready
                ? cms.editions.find((e) => e.id === edition.id)?.[
                    `title_${language}`
                  ]
                : edition.language === "ka" ? t.georgianEdition : edition.language === "ckb"
                  ? t.soraniEdition
                  : t.englishEdition}
            </option>
          ))}
        </select>
        <span>{t.dailyRefresh}</span>
      </div>
      <Attribution edition={edition} language={language} compact />
  </>;
}
const highlightStorageKey = "scripture-highlights-v1";
const highlightColors = ["#facc15","#fb923c","#f87171","#f472b6","#c084fc","#818cf8","#60a5fa","#22d3ee","#4ade80","#a3e635"];
const highlightWords = {
  en: ["Highlight verse","Remove highlight","Commentary & AI","Close","Yellow","Orange","Red","Pink","Purple","Indigo","Blue","Cyan","Green","Lime","Tap a verse to highlight it or open its commentary."],
  ckb: ["ڕەنگکردنی ئایەت","سڕینەوەی ڕەنگ","ڕوونکردنەوە و AI","داخستن","زەرد","پرتەقاڵی","سوور","پەمەیی","مۆر","نیلی","شین","شینی کاڵ","سەوز","سەوزی کاڵ","دەست لە ئایەتێک بدە بۆ ڕەنگکردن یان خوێندنەوەی ڕوونکردنەوەکەی."],
  ka: ["მუხლის მონიშვნა","მონიშვნის წაშლა","განმარტება და AI","დახურვა","ყვითელი","ნარინჯისფერი","წითელი","ვარდისფერი","იისფერი","ინდიგო","ლურჯი","ცისფერი","მწვანე","ღია მწვანე","შეეხეთ მუხლს მის მოსანიშნად ან განმარტების გასახსნელად."],
  ru: ["Выделить стих","Убрать выделение","Толкование и ИИ","Закрыть","Жёлтый","Оранжевый","Красный","Розовый","Фиолетовый","Индиго","Синий","Голубой","Зелёный","Салатовый","Нажмите на стих, чтобы выделить его или открыть толкование."],
  kmr: ["Ayêtê nîşan bike","Nîşanê rake","Şîrove û AI","Bigire","Zer","Porteqalî","Sor","Pembe","Mor","Îndîgo","Şîn","Şîna vekirî","Kesk","Keska vekirî","Li ayêtê bitikîne da ku nîşan bikî an şîrove bixwînî."]
};
localize(highlightWords);
function readHighlights() {
  try { const saved=JSON.parse(localStorage.getItem(highlightStorageKey)||"{}"); return saved && typeof saved==="object" && !Array.isArray(saved)?saved:{}; } catch { return {}; }
}
const positionKey = language => ["ka","ru"].includes(language) ? `scripture-position:${language}` : "scripture-position";
export function BibleReader({ t, language }) {
  const cms = useEditorial(),
    w = useEditorialWords(language);
  const [reading, setReading] = useState(() => readingFromLocation(language));
  // Read before this visit writes anything: is the reader opening where the last one ended?
  const [keptHere] = useState(() => {
    try {
      const kept = JSON.parse(localStorage.getItem(positionKey(language)));
      return !!kept && kept.translation === reading.translation && kept.book === reading.book && kept.chapter === reading.chapter && (kept.verse > 1 || readPlace()?.type === "bible");
    } catch { return false; }
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [openVerse, setOpenVerse] = useState(null);
  const [editionPicker, setEditionPicker] = useState(false);
  const [passagePicker, setPassagePicker] = useState(false);
  const [bookSearch, setBookSearch] = useState("");
  const [draftBook, setDraftBook] = useState(null);
  const [studyMode, setStudyMode] = useState(true);
  const [readerMenu,setReaderMenu]=useState(false);
  const [markedVerse,setMarkedVerse]=useState(null);
  const [copyStatus,setCopyStatus]=useState(null);
  const copyWords=verseCopyWords[language]||verseCopyWords.en;
  function toggleVerseMenu(verse){setOpenVerse(null);setCopyStatus(null);setMarkedVerse(current=>current===verse?null:verse);}
  async function copyVerse(verse,text){const value=`${text}\n${bookName} ${reading.chapter}:${verse}`;const key=highlightKey(verse);const copied=await copyVerseText(value);setCopyStatus({key,copied,value});}
  const [highlights,setHighlights]=useState(readHighlights);
  const hw=highlightWords[language]||highlightWords.en;
  const highlightKey=verse=>[reading.translation,reading.book,reading.chapter,verse].join(":");
  function colorVerse(verse,color){
    setHighlights(previous=>{
      const updated={...previous};
      if(color) updated[highlightKey(verse)]=color;
      else delete updated[highlightKey(verse)];
      return updated;
    });
  }
  useEffect(()=>{try{localStorage.setItem(highlightStorageKey,JSON.stringify(highlights));}catch{}},[highlights]);
  const videoWords=(localize({ru:["Перед чтением","Читайте вместе со святыми отцами.","Красные номера стихов с точкой обозначают наличие святоотеческого текста. Нажмите на стих, чтобы прочитать толкование.","Настройки чтения","Выделить стих"],en:["Before you read","Read with the Fathers.","Red verse numbers with a dot indicate available patristic texts. Tap a verse to read its commentary.","Reader options","Highlight verse"],ckb:["پێش خوێندنەوە","لەگەڵ باوکانی کڵێسا بخوێنەوە.","ژمارە سوورەکانی ئایەتەکان کە خاڵێکیان لە تەنیشتە، دەقی باوکانی کڵێسایان بۆ بەردەستە. دەست لە ئایەتەکە بدە بۆ خوێندنەوەی ڕوونکردنەوەکە.","هەڵبژاردەکانی خوێندنەوە","دیاریکردنی ئایەت"],ka:["კითხვის წინ","წაიკითხეთ ეკლესიის მამებთან ერთად.","წითელი მუხლის ნომერი წერტილით მიუთითებს ხელმისაწვდომ პატრისტიკულ ტექსტზე. შეეხეთ მუხლს კომენტარის წასაკითხად.","კითხვის პარამეტრები","მუხლის მონიშვნა"]}))[language]||["Before you read","Read with the Fathers.","Red verse numbers with a dot indicate available patristic texts. Tap a verse to read its commentary.","Reader options","Highlight verse"];
  const labels = (localize({ru:["Выбрать отрывок","Поиск книг","Чтение","Изучение","Закрыть","Выбрать главу"],en:["Choose passage","Search books","Reading","Study","Close","Select chapter"],ckb:["بەشێک هەڵبژێرە","گەڕان بەدوای کتێبەکان","خوێندنەوە","لێکۆڵینەوە","داخستن","بەش هەڵبژێرە"],ka:["აირჩიეთ მონაკვეთი","წიგნების ძიება","კითხვა","შესწავლა","დახურვა","აირჩიეთ თავი"],kmr:["Beşê hilbijêre","Li pirtûkan bigere","Xwendin","Lêkolîn","Bigire","Beşê hilbijêre"]}))[language] || ["Choose passage","Search books","Reading","Study","Close","Select chapter"];
  const studyWords = (localize({ru:{kicker:"СВЯЩЕННОЕ ПИСАНИЕ · ПРАВОСЛАВНОЕ ПРЕДАНИЕ",editions:"Издания Библии",change:"Сменить издание",choose:"Выберите издание Библии",read:"Священное Писание",comment:"Читайте Священное Писание вместе со святыми отцами.",end:"Конец главы"},en:{kicker:"SCRIPTURE · THE ORTHODOX TRADITION",editions:"Bible editions",change:"Change edition",choose:"Choose a Bible edition",read:"Sacred Scripture",comment:"Read the Scriptures with the Church Fathers.",end:"End of chapter"},ckb:{kicker:"نووسراوە پیرۆزەکان · نەریتی ئۆرتۆدۆکسی ڕۆم",editions:"وەشانەکانی کتێبی پیرۆز",change:"گۆڕینی وەشان",choose:"وەشانێک هەڵبژێرە",read:"کتێبی پیرۆز",comment:"کتێبی پیرۆز لەگەڵ باوکانی کڵێسا بخوێنەوە.",end:"کۆتایی بەش"},ka:{kicker:"წმინდა წერილი · მართლმადიდებლური ტრადიცია",editions:"ბიბლიის გამოცემები",change:"გამოცემის შეცვლა",choose:"აირჩიეთ ბიბლიის გამოცემა",read:"წმინდა წერილი",comment:"წაიკითხეთ წმინდა წერილი ეკლესიის მამებთან ერთად.",end:"თავის დასასრული"}}))[language] || {kicker:"SCRIPTURE · THE ORTHODOX TRADITION",editions:"Bible editions",change:"Change edition",choose:"Choose a Bible edition",read:"Sacred Scripture",comment:"Read the Scriptures with the Church Fathers.",end:"End of chapter"};
  useEffect(() => {setOpenVerse(null);setMarkedVerse(null);setCopyStatus(null);}, [reading.translation, reading.book, reading.chapter]);
  const edition = editionFor(reading.translation);
  const book = edition.books.find((b) => b.id === reading.book);
  const bookName = cms.text(
    `bible.book.${book.id}`,
    edition.language,
    book.name,
  );
  const editorialPath = `/bible/editorial?book=${reading.book}&chapter=${reading.chapter}&edition=${reading.translation}`;
  const editorial = useEditorialResource(
    editorialPath,
    { enabled: cms.ready === true },
  );
  const available = scriptureEditions.filter(
    (e) => e.id === "ru_rst" || !cms.ready || cms.editions.some((setting) => setting.id === e.id),
  );
  const editionSetting = cms.editions.find((e) => e.id === edition.id);
  const editionTitle = e => cms.editions.find(setting => setting.id === e.id)?.[`title_${language}`] || e.name || e.englishName;
  const editionShort = e => ({eng_webu:"WEB",ckb_bib:"CKB",ka_ogb:"OGB",ru_rst:"СИН"})[e.id] || e.id;
  useEffect(() => {
    if (
      cms.ready &&
      available.length &&
      !available.some((e) => e.id === reading.translation)
    )
      navigate({
        translation: available[0].id,
        book: reading.book,
        chapter: reading.chapter,
      });
  }, [cms.ready, cms.editions, reading.translation]);
  function rememberVerse(verse) {
    const next = { ...reading, verse };
    setReading(next);
    history.replaceState(null, "", readingHref(next));
    try {
      localStorage.setItem(["ka","ru"].includes(language) ? `scripture-position:${language}` : "scripture-position", JSON.stringify(next));
    } catch {}
  }
  useEffect(() => {
    const sync = () => {
      if (location.hash.split("?")[0] === "#bible")
        setReading(readingFromLocation(language));
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [language]);
  useEffect(() => {
    const controller = new AbortController();
    let alive = true;
    const timeout = setTimeout(() => controller.abort(), 20000);
    setLoading(true);
    setError(false);
    setResult(null);
    try {
      localStorage.setItem(["ka","ru"].includes(language) ? `scripture-position:${language}` : "scripture-position", JSON.stringify(reading));
    } catch {}
    loadChapter(reading, { signal: controller.signal })
      .then((data) => {
        if (alive) setResult(data);
      })
      .catch(() => {
        if (alive) setError(true);
      })
      .finally(() => {
        clearTimeout(timeout);
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [reading.translation, reading.book, reading.chapter, attempt]);
  useEffect(() => {
    if (!loading && reading.verse && result) {
      let live = true;
      const show = () => live && document.getElementById(`scripture-verse-${reading.verse}`)?.scrollIntoView({ block: "center" });
      const timer = setTimeout(show, 0);
      // Kurdish and Georgian fonts arrive late and move the verses; settle on the verse again.
      document.fonts?.ready.then(() => requestAnimationFrame(show));
      return () => { live = false; clearTimeout(timer); };
    }
  }, [loading, reading.verse, result]);
  useEffect(() => () => forgetPlace("bible"), []);
  useEffect(() => { keepPlace({ type: "bible", reading }); }, [reading]);
  // The verse in the middle of the screen is the place, without the reader having to tap it.
  useEffect(() => {
    if (loading || !result) return;
    let timer;
    const note = () => {
      const middle = window.innerHeight / 2;
      let verse;
      for (const node of document.querySelectorAll('[id^="scripture-verse-"]')) {
        if (node.getBoundingClientRect().top > middle) break;
        verse = Number(node.id.slice("scripture-verse-".length));
      }
      const { verse: _, ...chapter } = reading;
      const spot = window.scrollY > 40 && verse > 1 ? { ...chapter, verse } : chapter;
      try { localStorage.setItem(positionKey(language), JSON.stringify(spot)); } catch {}
      keepPlace({ type: "bible", reading: spot });
      history.replaceState(history.state, "", readingHref(spot));
    };
    const later = () => { clearTimeout(timer); timer = setTimeout(note, 250); };
    window.addEventListener("scroll", later, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener("scroll", later); };
  }, [loading, result, reading, language]);
  function navigate(next) {
    const safe = normalizeReading(next, language);
    setReading(safe);
    setOpenVerse(null);
    // Shareable passages, including links from the daily verse, stay on this site.
    history.replaceState(null, "", readingHref(safe));
  }
  const previous = adjacentReading(reading, -1),
    next = adjacentReading(reading, 1);
  const touchStart = useRef(null);
  function turnTo(target) {
    if (!target) return;
    navigate(target);
    window.scrollTo(0, 0);
  }
  function startSwipe(event) {
    const point = event.touches[0];
    touchStart.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY, time: Date.now() } : null;
  }
  function endSwipe(event) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || window.getSelection()?.toString() || event.target.closest(".verse-palette, dialog, input, textarea")) return;
    const point = event.changedTouches[0];
    const move = swipeDirection(point.clientX - start.x, point.clientY - start.y, Date.now() - start.time, edition.direction === "rtl");
    if (move) turnTo(move === "next" ? next : previous);
  }
  const pickerBook = edition.books.find(b=>b.id===draftBook) || book;
  const chapters = Array.from({length:pickerBook.lastChapterNumber-pickerBook.firstChapterNumber+1},(_,i)=>pickerBook.firstChapterNumber+i);
  const bookLabel = b => cms.text(`bible.book.${b.id}`,edition.language,b.name);
  const filteredBooks = edition.books.filter(b=>`${bookLabel(b)} ${b.id}`.toLocaleLowerCase().includes(bookSearch.trim().toLocaleLowerCase()));
  function openPassagePicker(){setDraftBook(book.id);setBookSearch("");setEditionPicker(false);setPassagePicker(v=>!v);}
  useEffect(()=>{const dismiss=e=>{if(e.key==="Escape"){setPassagePicker(false);setEditionPicker(false);setMarkedVerse(null);setReaderMenu(false);}};window.addEventListener("keydown",dismiss);return()=>window.removeEventListener("keydown",dismiss);},[]);
  if (cms.ready && !available.length)
    return (
      <div className="page">
        <h1>{t.bibleTitle}</h1>
        <p>{w.empty}</p>
      </div>
    );
  return (
    <div className="page bible-reader-page video-reader">
      <WelcomeBack language={language} returning={keptHere && !loading && !error} onStart={() => window.scrollTo(0, 0)} />
      <div className="video-reader-top">
        <a href="#home" className="video-round-button" aria-label={t.home||"Home"}><ArrowLeft size={19}/></a>
        <div className="video-reader-menu"><button type="button" className="video-round-button" aria-label={videoWords[3]} aria-expanded={readerMenu} onClick={()=>setReaderMenu(v=>!v)}>···</button>
        {readerMenu&&<div className="video-menu-panel"><button type="button" aria-pressed={studyMode} onClick={()=>{setStudyMode(v=>!v);setOpenVerse(null);setReaderMenu(false)}}>{studyMode?labels[2]:labels[3]}</button><button type="button" disabled={!openVerse&&!reading.verse&&!markedVerse} onClick={()=>{setMarkedVerse(reading.verse||openVerse||markedVerse);setReaderMenu(false)}}>{videoWords[4]}</button></div>}</div>
      </div>
      {language==="kmr" && <p className="reader-language-note">{t.kurmanjiPending}</p>}
      <header className="video-chapter-header">
        <div className="reader-identity"><img src="/kurdistan-cross-transparent.svg" alt="" width="34" height="34"/><span>{studyWords.read}</span></div>
        <h1 dir={edition.direction}>{bookName}</h1>
        <div className="reader-controls-row">
        <button className="video-chapter-select" type="button" aria-expanded={passagePicker} aria-controls="reading-passage-panel" onClick={openPassagePicker}><BookOpen size={17}/>{t.chapter} <bdi>{reading.chapter}</bdi><ChevronDown size={15}/></button>
        <div className="study-edition-control">
            <button className="video-edition-select" type="button" aria-expanded={editionPicker} aria-controls="study-edition-options" title={editionTitle(edition)} onClick={()=>{setPassagePicker(false);setEditionPicker(v=>!v)}}><bdi>{editionShort(edition)}</bdi><span>{studyWords.editions}</span><ChevronDown size={15}/></button>
            <div id="study-edition-options" className="study-edition-options" hidden={!editionPicker}>
              <div className="reading-picker-head"><strong>{studyWords.choose}</strong><button type="button" onClick={()=>setEditionPicker(false)} aria-label={hw[3]}><X size={18}/></button></div>
              {available.map(e=><button key={e.id} className="study-edition-option" type="button" aria-pressed={reading.translation===e.id} onClick={()=>{navigate({...reading,translation:e.id,verse:undefined});setEditionPicker(false);setDraftBook(null)}}>
                <span className="study-edition-code" dir="ltr">{editionShort(e)}</span><span><strong>{editionTitle(e)}</strong><small>{({en:"English",ckb:"کوردی (سۆرانی)",ka:"ქართული",ru:"Русский"})[e.language]}</small></span><span className="study-edition-check" aria-hidden="true">{reading.translation===e.id?"✓":""}</span>
              </button>)}

            </div>
        </div>
        </div>
          <section className="reading-passage-panel" id="reading-passage-panel" hidden={!passagePicker}>
            <div className="reading-picker-head"><strong>{labels[0]}</strong><button type="button" onClick={()=>setPassagePicker(false)} aria-label={labels[4]}><X size={18}/></button></div>
            <label className="reading-book-search"><Search size={16}/><input value={bookSearch} onChange={e=>setBookSearch(e.target.value)} placeholder={labels[1]} aria-label={labels[1]}/></label>
            <div className="reading-picker-columns">
              <div className="reading-book-list">
                {[[t.oldTestament,b=>!b.isApocryphal&&b.order<=39],[t.newTestament,b=>!b.isApocryphal&&b.order>39],[t.deuterocanonical,b=>b.isApocryphal]].map(([title,include])=>{const list=filteredBooks.filter(include);return list.length?<section key={title}><h3>{title}</h3>{list.map(b=><button type="button" key={b.id} aria-pressed={pickerBook.id===b.id} onClick={()=>setDraftBook(b.id)}>{bookLabel(b)}</button>)}</section>:null})}
              </div>
              <div className="reading-chapter-list"><h3>{labels[5]}</h3><strong dir={edition.direction}>{bookLabel(pickerBook)}</strong><div className="reading-chapter-grid">{chapters.map(n=><button key={n} type="button" aria-pressed={pickerBook.id===book.id&&n===reading.chapter} onClick={()=>{navigate({translation:edition.id,book:pickerBook.id,chapter:n});setPassagePicker(false)}}>{n}</button>)}</div></div>
            </div>
          </section>
      </header>
      <div className="video-reader-divider" aria-hidden="true"/>
      <details className="video-before-read"><summary>{videoWords[0]}<ChevronDown size={15}/></summary><p>{studyWords.comment}</p><p>{editionTitle(edition)}</p></details>
      {studyMode&&<p className="video-reader-hint"><strong>{videoWords[1]}</strong> {hw[14]}</p>}
      <div className="reading-room-main">
      <div aria-live="polite" aria-busy={loading}>
        {loading ? (
          <div className="reader-loading">
            <LoaderCircle className="spin" size={23} />
            <p>{t.loading}</p>
          </div>
        ) : error ? (
          <div className="reader-error" role="alert">
            <p>{t.scriptureError}</p>
            <button
              className="button"
              onClick={() => setAttempt((value) => value + 1)}
            >
              {t.retry}
            </button>
          </div>
        ) : (
          <>
            {result.offline && (
              <p className="reader-language-note">{t.cachedChapter}</p>
            )}
            <article
              key={`${reading.translation}-${reading.book}-${reading.chapter}`}
              onTouchStart={startSwipe}
              onTouchEnd={endSwipe}
              className="scripture-chapter"
              dir={edition.direction}
              lang={edition.language}
              aria-label={`${bookName} ${reading.chapter}`}
            >
              {result.data.chapter.content.map((row, index) => {
                if (row.type === "heading")
                  return <h3 key={index}>{row.text}</h3>;
                if (row.type === "hebrew_subtitle")
                  return (
                    <p className="scripture-subtitle" key={index}>
                      {row.text}
                    </p>
                  );
                if (row.type !== "verse") return null;
                const override = (editorial.path === editorialPath ? editorial.data : null)?.overrides?.find(
                  (item) => item.verse === row.number,
                );
                const editorialRows=(editorial.path===editorialPath?editorial.data?.explanations:null)||[];
                const hasText=editorialRows.some(x=>x.verse_start<=row.number&&x.verse_end>=row.number&&(edition.language==="ckb"||language==="ckb"?[x.body_en]:[x.body_en,x.body_ckb,x.body_ka,x.body_kmr]).some(Boolean))||verseCommentarySources(reading.book,reading.chapter,row.number).length>0;
                const savedColor=highlights[highlightKey(row.number)];
                const color=highlightColors.includes(savedColor)?savedColor:null;
                return (
                  <React.Fragment
                    key={`${reading.book}-${reading.chapter}-${row.number}`}
                  >
                    <div
                      id={`scripture-verse-${row.number}`}
                      className={`scripture-verse${studyMode&&hasText?" has-patristic":""}${color?" video-marked":""}${markedVerse===row.number?" verse-action-selected":""}`} style={color?{"--verse-color":color}:undefined}
                    >
                      <div className="scripture-verse-trigger" onClick={() => { if (window.getSelection()?.toString()) return; toggleVerseMenu(row.number); }}>
                        <button className="scripture-verse-number" type="button" aria-label={`${hw[0]} · ${row.number}`} aria-expanded={markedVerse === row.number} aria-controls={markedVerse===row.number?`verse-palette-${row.number}`:undefined} onClick={event=>{event.stopPropagation();toggleVerseMenu(row.number);}}><sup>{row.number}{studyMode&&hasText&&<i aria-hidden="true"/>}</sup></button>
                        <span className="scripture-verse-text">{override ? override.text : row.text || (edition.language === "ka" ? t.sourceVerseMissing : "")}</span>
                      </div>
                      {markedVerse===row.number && <div className="verse-palette" id={`verse-palette-${row.number}`} role="group" aria-label={hw[0]} lang={language} dir={language==="ckb"?"rtl":"ltr"}>
                        <div className="verse-palette-heading"><strong>{hw[0]} · <bdi>{reading.chapter}:{row.number}</bdi></strong><button type="button" className="verse-palette-close" aria-label={hw[3]} onClick={()=>setMarkedVerse(null)}><X size={18}/></button></div>
                        <div className="verse-swatches">{highlightColors.map((shade,i)=><button type="button" key={shade} title={hw[i+4]} aria-label={hw[i+4]} aria-pressed={color===shade} style={{"--swatch":shade}} onClick={()=>colorVerse(row.number,shade)}><span aria-hidden="true">{color===shade?"✓":""}</span></button>)}</div>
                        {verseAudio(reading.translation,reading.book,reading.chapter,row.number)&&<RecordingPlayer key={`${reading.translation}:${reading.book}:${reading.chapter}:${row.number}`} src={verseAudio(reading.translation,reading.book,reading.chapter,row.number)} language={language}/>}
                        <div className="verse-palette-actions"><button type="button" disabled={!(override?override.text:row.text)} onClick={()=>copyVerse(row.number,override?override.text:row.text)}>{copyStatus?.key===highlightKey(row.number)&&copyStatus.copied?<Check size={16}/>:<Copy size={16}/>}<span>{copyStatus?.key===highlightKey(row.number)&&copyStatus.copied?copyWords.copied:copyWords.copy}</span></button><button type="button" disabled={!color} onClick={()=>colorVerse(row.number,null)}>{hw[1]}</button>{studyMode&&<button type="button" onClick={()=>{setMarkedVerse(null);setOpenVerse(row.number)}}><BookOpen size={16}/>{hw[2]}</button>}</div>
                        {copyStatus?.key===highlightKey(row.number)&&<div className="verse-copy-status" role="status">{copyStatus.copied?copyWords.copied:<><label htmlFor={`verse-copy-${row.number}`}>{copyWords.manual}</label><textarea id={`verse-copy-${row.number}`} dir={edition.direction} lang={edition.language} readOnly value={copyStatus.value} onFocus={e=>e.target.select()} rows={3}/></>}</div>}
                      </div>}
                    </div>
                    <VerseFathers
                      book={reading.book}
                      chapter={reading.chapter}
                      verse={row.number}
                      language={edition.language === "ckb" ? "ckb" : language}
                      explanations={editorialRows}
                      loading={cms.ready === null || (cms.ready === true && (editorial.path !== editorialPath || editorial.loading))}
                      error={cms.ready === true && editorial.path === editorialPath ? editorial.error : null}
                      retry={editorial.retry}
                    />
                    {override && (
                      <BibleRevision
                        override={override}
                        original={row.text}
                        language={language}
                      />
                    )}
                    {studyMode && (
                      <VerseExplanations
                        verse={row.number}
                        language={language}
                        onOpen={rememberVerse}
                        passageKey={`${reading.book}-${reading.chapter}`}
                        book={reading.book}
                        bookName={bookName}
                        chapter={reading.chapter}
                        edition={reading.translation}
                        verseText={override ? override.text : row.text}
                        open={openVerse === row.number}
                        onToggle={() => setOpenVerse(null)}
                      />
                    )}
                    {!!row.footnotes?.length && (
                      <details className="verse-notes">
                        <summary>
                          {t.verseNotes} <bdi>{row.number}</bdi>
                        </summary>
                        {row.footnotes.map((note, i) => (
                          <p key={i}>{note.text}</p>
                        ))}
                      </details>
                    )}
                  </React.Fragment>
                );
              })}
            </article>
            <footer className="study-chapter-footer"><span>{studyWords.end}</span><div className="chapter-navigation"><button type="button" className="button secondary" disabled={!previous} onClick={()=>{navigate(previous);window.scrollTo({top:0,behavior:"auto"});}}><ArrowLeft size={17}/><span>{t.previousChapter}</span></button><button type="button" className="button secondary" disabled={!next} onClick={()=>{navigate(next);window.scrollTo({top:0,behavior:"auto"});}}><span>{t.nextChapter}</span><ArrowRight size={17}/></button></div></footer>
          </>
        )}
      </div>
      <Attribution edition={edition} language={language} />
            {edition.language === "ka" && <p className="reader-language-note">{language === "ka" ? t.georgianScope : "This historical Old Georgian edition contains the 27 New Testament books. It is not a newly commissioned modern Georgian translation."}</p>}
      <p className="reader-scope editorial-verbatim">
        {edition.id === "ru_rst" ? (language === "ru" ? "Полное издание: 77 книг, включая неканонические книги Ветхого Завета; Молитва Манассии представлена отдельно. Нумерация стихов и псалмов соответствует изданию." : "Complete 77-book Synodal edition, with the Prayer of Manasseh separately listed. Verse and Psalm numbering follows this edition.") : editionSetting
          ? editionSetting[`description_${language}`]
          : edition.language === "ckb"
            ? t.soraniScope
            : t.englishScope}
      </p>
      </div>
      <nav className="video-chapter-dock" aria-label={t.chapter}><button type="button" disabled={!previous} aria-label={t.previousChapter} onClick={()=>{navigate(previous);window.scrollTo(0,0)}}><ArrowLeft size={18}/></button><button type="button" onClick={()=>{openPassagePicker();if(window.innerWidth>600)window.scrollTo(0,0)}}><span dir={edition.direction}>{bookName} {reading.chapter}</span></button><button type="button" disabled={!next} aria-label={t.nextChapter} onClick={()=>{navigate(next);window.scrollTo(0,0)}}><ArrowRight size={18}/></button></nav>
    </div>
  );
}
