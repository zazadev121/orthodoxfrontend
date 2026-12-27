import { localize } from "./localize.js";
import { saints } from "./saints-data.js";
import { books } from "./books-data.js";
import { topics } from "./book-topics.js";
import { councils } from "./orthodox-home.jsx";
import { russianDiscover } from "./russian-copy.js";
import React, { useState } from "react";
import { Search } from "lucide-react";
import {
  useEditorial,
  useEditorialResource,
  useEditorialWords,
} from "./editorial-context.jsx";
import { authorName, profileHref, searchKey, textFor } from "./editorial.js";
import "./discover.css";

// These are editorial labels, not automatically generated religious content.
// Each value can be overridden in General Content Management at discover.<key>.
export const discoverTranslations = {
  ru: russianDiscover,
  en: {
    title: "Discover",
    search: "Search",
    saints: "Saints",
    saintsDescription: "The lives, teachings, and works of Eastern Orthodox saints.",
    reading: "Reading",
    readingDescription: "Read the writings of the Holy Fathers and Eastern Orthodox spiritual literature.",
    history: "Eastern Orthodox History",
    historyDescription: "Discover the history and heritage of the Eastern Orthodox Church.",
    councils: "Councils",
    councilsDescription: "Explore the Seven Ecumenical Councils and other important synods.",
    theology: "Theology",
    theologyDescription: "Study Eastern Orthodox doctrine and theology.",
    prayers: "Prayers",
    prayersDescription: "Discover traditional Eastern Orthodox prayers and liturgical texts.",
    empty: "No categories match your search.",
    readingEmpty: "No writings have been published yet.",
    historyEmpty: "No historical articles have been published yet.",
    quotes: "Saints’ Quotes",
    back: "Back to Discover",
    imageSources: "Historical image sources",
    iconSources: "Traditional icons: source credits are available on each saint’s profile.",
    manuscriptSource: "Jaharis Byzantine Lectionary, about 1100 · The Metropolitan Museum of Art · Public domain",
    loadError: "This collection could not be loaded. Please try again.",
  },
  ckb: {
    title: "گەڕان و دۆزینەوە",
    search: "گەڕان",
    saints: "پایەپیرۆزان",
    saintsDescription: "ژیان، فێرکاری و بەرهەمەکانی پایەپیرۆزانی ئۆرتۆدۆکسی ڕۆم.",
    reading: "خوێندنەوە",
    readingDescription: "نووسینەکانی باوکانی کڵێسا و ئەدەبیاتی ڕۆحیی ئۆرتۆدۆکسی ڕۆم بخوێنەوە.",
    history: "مێژووی ئۆرتۆدۆکسی ڕۆم",
    historyDescription: "مێژوو و میراتی کڵێسای ئۆرتۆدۆکسی ڕۆم بناسە.",
    councils: "ئەنجومەنەکان",
    councilsDescription: "حەوت ئەنجومەنی گشتی و ئەنجومەنە گرنگەکانی دیکە بناسە.",
    theology: "خوداناسی",
    theologyDescription: "عەقیدە و خوداناسیی ئۆرتۆدۆکسی ڕۆم بخوێنە.",
    prayers: "نوێژ و دوعا",
    prayersDescription: "نوێژە نەریتییەکان و دەقە پەرستنییەکانی ئۆرتۆدۆکسی ڕۆم بناسە.",
    empty: "هیچ بەشێک لەگەڵ گەڕانەکەت ناگونجێت.",
    readingEmpty: "هێشتا هیچ نووسینێک بڵاو نەکراوەتەوە.",
    historyEmpty: "هێشتا هیچ وتارێکی مێژوویی بڵاو نەکراوەتەوە.",
    quotes: "وتەکانی پایەپیرۆزان",
    back: "گەڕانەوە بۆ دۆزینەوە",
    imageSources: "سەرچاوەی وێنە مێژووییەکان",
    iconSources: "ئایکۆنە نەریتییەکان: سەرچاوەکان لە پڕۆفایلی هەر پایەپیرۆزێکدا هەن.",
    manuscriptSource: "دەستنووسی بیزەنتیی جاهاریس، نزیکەی ١١٠٠ · مۆزەخانەی مێترۆپۆلیتن · موڵکی گشتی",
    loadError: "ئەم کۆمەڵەیە بار نەبوو. تکایە دووبارە هەوڵ بدەوە.",
  },
  kmr: {
    title: "Bikole",
    search: "Lêgerîn",
    saints: "Pîroz",
    saintsDescription: "Jiyan, hînkirin û berhemên pîrozên Ortodoks.",
    reading: "Xwendin",
    readingDescription: "Nivîsên Bavên Dêrê û edebiyata giyanî ya Ortodoks bixwîne.",
    history: "Dîroka Ortodoksiyê",
    historyDescription: "Dîrok û mîrateya Dêra Ortodoks nas bike.",
    councils: "Civînên Dêrê",
    councilsDescription: "Heft Civînên Ekumenîk û civînên din ên girîng nas bike.",
    theology: "Teolojî",
    theologyDescription: "Doktrîn û teolojiya Ortodoks bixwîne.",
    prayers: "Dua",
    prayersDescription: "Duayên kevneşopî û nivîsên lîturjîk ên Ortodoks nas bike.",
    empty: "Tu beş li lêgerîna te nayê.",
    readingEmpty: "Hêj tu nivîs nehatiye weşandin.",
    historyEmpty: "Hêj tu gotara dîrokî nehatiye weşandin.",
    quotes: "Gotinên Pîrozan",
    back: "Vegere Bikole",
    imageSources: "Çavkaniyên wêneyên dîrokî",
    iconSources: "Îkonên kevneşopî: çavkanî li profîla her pîrozî hene.",
    manuscriptSource: "Lectionarya Bîzansî ya Jaharis, nêzî 1100 · Muzeya Metropolitan · Milkê giştî",
    loadError: "Ev berhevok nehat barkirin. Ji kerema xwe dîsa biceribîne.",
  },
  ka: {
    title: "აღმოაჩინე",
    search: "ძიება",
    saints: "წმინდანები",
    saintsDescription: "მართლმადიდებელ წმინდანთა ცხოვრება, სწავლებები და ნაშრომები.",
    reading: "საკითხავი",
    readingDescription: "წაიკითხეთ წმინდა მამათა ნაშრომები და მართლმადიდებლური სასულიერო ლიტერატურა.",
    history: "მართლმადიდებლობის ისტორია",
    historyDescription: "გაეცანით მართლმადიდებელი ეკლესიის ისტორიასა და მემკვიდრეობას.",
    councils: "საეკლესიო კრებები",
    councilsDescription: "გაეცანით შვიდ მსოფლიო კრებასა და სხვა მნიშვნელოვან საეკლესიო კრებებს.",
    theology: "ღვთისმეტყველება",
    theologyDescription: "შეისწავლეთ მართლმადიდებლური მოძღვრება და ღვთისმეტყველება.",
    prayers: "ლოცვები",
    prayersDescription: "გაეცანით ტრადიციულ მართლმადიდებლურ ლოცვებსა და საღვთისმსახურო ტექსტებს.",
    empty: "თქვენი ძიების შესაბამისი განყოფილება ვერ მოიძებნა.",
    readingEmpty: "ნაშრომები ჯერ არ გამოქვეყნებულა.",
    historyEmpty: "ისტორიული სტატიები ჯერ არ გამოქვეყნებულა.",
    quotes: "წმინდანთა გამონათქვამები",
    back: "დაბრუნება აღმოჩენის გვერდზე",
    imageSources: "ისტორიული გამოსახულებების წყაროები",
    iconSources: "ტრადიციული ხატების წყაროები მითითებულია თითოეული წმინდანის გვერდზე.",
    manuscriptSource: "იაჰარისის ბიზანტიური სახარება, დაახლოებით 1100 წელი · მეტროპოლიტენის მუზეუმი · საჯარო საკუთრება",
    loadError: "კრებულის ჩატვირთვა ვერ მოხერხდა. გთხოვთ, სცადოთ ხელახლა.",
  },
};

// Words for the sections added around the original six.
const extraWords = {
  "en": {
    "bible": "Holy Bible",
    "bibleDescription": "Read the Scriptures with the Church Fathers.",
    "books": "Books",
    "booksDescription": "Orthodox books to read here or download.",
    "fathers": "Church Fathers",
    "fathersDescription": "Sayings of the Holy Fathers, with their sources.",
    "calendar": "Church Calendar",
    "calendarDescription": "Feasts and fasts of the Church year, on the old calendar.",
    "start": "New here? Start here",
    "startDescription": "What the Eastern Orthodox Church is, and what it believes.",
    "sources": "Sources",
    "sourcesDescription": "Where the texts and icons on this site come from.",
    "bySubject": "The faith, by subject",
    "fathersRail": "The Holy Fathers",
    "seeAll": "See all",
    "count": "items"
  },
  "ckb": {
    "bible": "کتێبی پیرۆز",
    "bibleDescription": "کتێبی پیرۆز لەگەڵ باوکانی کڵێسا بخوێنەوە.",
    "books": "کتێبەکان",
    "booksDescription": "کتێبی ئۆرتۆدۆکسی بۆ خوێندنەوە و داگرتن.",
    "fathers": "باوکانی کڵێسا",
    "fathersDescription": "وتەکانی باوکانی پیرۆز لەگەڵ سەرچاوەکانیان.",
    "calendar": "ڕۆژژمێری کڵێسا",
    "calendarDescription": "جەژن و ڕۆژووەکانی ساڵی کڵێسا بە ڕۆژژمێری کۆن.",
    "start": "نوێیت؟ لێرەوە دەست پێ بکە",
    "startDescription": "کڵێسای ئۆرتۆدۆکسی ڕۆم چییە و باوەڕی بە چییە.",
    "sources": "سەرچاوەکان",
    "sourcesDescription": "دەق و ئایکۆنەکانی ماڵپەڕەکە لە کوێوە هاتوون.",
    "bySubject": "باوەڕ بەپێی بابەت",
    "fathersRail": "باوکانی پیرۆز",
    "seeAll": "هەمووی ببینە",
    "count": "دانە"
  },
  "ka": {
    "bible": "ბიბლია",
    "bibleDescription": "იკითხეთ წმინდა წერილი ეკლესიის მამებთან ერთად.",
    "books": "წიგნები",
    "booksDescription": "მართლმადიდებლური წიგნები წასაკითხად და ჩამოსატვირთად.",
    "fathers": "ეკლესიის მამები",
    "fathersDescription": "წმინდა მამათა გამონათქვამები წყაროებით.",
    "calendar": "საეკლესიო კალენდარი",
    "calendarDescription": "საეკლესიო წლის დღესასწაულები და მარხვები ძველი სტილით.",
    "start": "ახალი ხართ? დაიწყეთ აქ",
    "startDescription": "რა არის მართლმადიდებელი ეკლესია და რა სწამს.",
    "sources": "წყაროები",
    "sourcesDescription": "საიდან არის საიტის ტექსტები და ხატები.",
    "bySubject": "რწმენა თემების მიხედვით",
    "fathersRail": "წმინდა მამები",
    "seeAll": "ყველას ნახვა",
    "count": "ერთეული"
  },
  "ru": {
    "bible": "Библия",
    "bibleDescription": "Читайте Священное Писание вместе с Отцами Церкви.",
    "books": "Книги",
    "booksDescription": "Православные книги для чтения и скачивания.",
    "fathers": "Отцы Церкви",
    "fathersDescription": "Изречения святых отцов с указанием источников.",
    "calendar": "Церковный календарь",
    "calendarDescription": "Праздники и посты церковного года по старому стилю.",
    "start": "Впервые здесь? Начните отсюда",
    "startDescription": "Что такое Православная Церковь и во что она верит.",
    "sources": "Источники",
    "sourcesDescription": "Откуда взяты тексты и иконы на сайте.",
    "bySubject": "Вера по темам",
    "fathersRail": "Святые отцы",
    "seeAll": "Смотреть все",
    "count": "записей"
  },
  "kmr": {
    "bible": "Bîblîya",
    "bibleDescription": "Nivîsara Pîroz bi Bavên Kilîseyê re bixwîne.",
    "books": "Pirtûk",
    "booksDescription": "Pirtûkên Rum Ortodoks ji bo xwendin û daxistinê.",
    "fathers": "Bavên Kilîseyê",
    "fathersDescription": "Gotinên Bavên Pîroz bi çavkanîyên wan.",
    "calendar": "Salnameya Kilîseyê",
    "calendarDescription": "Cejn û rojîyên sala Kilîseyê li gor salnameya kevn.",
    "start": "Tu nû yî? Ji vir dest pê bike",
    "startDescription": "Kilîseya Rum Ortodoks çi ye û bi çi bawer dike.",
    "sources": "Çavkanî",
    "sourcesDescription": "Nivîs û îkonên malperê ji ku hatine.",
    "bySubject": "Bawerî li gor mijaran",
    "fathersRail": "Bavên Pîroz",
    "seeAll": "Hemûyan bibîne",
    "count": "heb"
  }
};
for (const [language, words] of Object.entries(extraWords)) {
  // Russian comes from a shared table, so copy it before adding to it.
  discoverTranslations[language] = { ...discoverTranslations[language], ...words };
}
for (const [language, words] of Object.entries({
  "en": {
    "groupRead": "Read",
    "groupLearn": "Learn the faith",
    "groupLife": "Life of the Church"
  },
  "ckb": {
    "groupRead": "خوێندنەوە",
    "groupLearn": "فێربوونی باوەڕ",
    "groupLife": "ژیانی کڵێسا"
  },
  "ka": {
    "groupRead": "საკითხავი",
    "groupLearn": "შეისწავლეთ რწმენა",
    "groupLife": "ეკლესიის ცხოვრება"
  },
  "ru": {
    "groupRead": "Чтение",
    "groupLearn": "Изучение веры",
    "groupLife": "Жизнь Церкви"
  },
  "kmr": {
    "groupRead": "Xwendin",
    "groupLearn": "Bawerîyê hîn bibe",
    "groupLife": "Jîyana Kilîseyê"
  }
})) {
  discoverTranslations[language] = { ...discoverTranslations[language], ...words };
}
localize(discoverTranslations);

export function discoverWords(language) {
  return discoverTranslations[language] || discoverTranslations.en;
}

// The icons are the site's already verified, locally bundled historical art.
// Image overrides are optional; the default page does not rely on hotlinked art.
const icon = (name) => `/icons/saints/${name}.webp`;
export const discoverCategories = [
  { id: "start", href: "#about", image: icon("andrew"), aliases: "new start about دەستپێک" },
  { id: "bible", href: "#bible", image: icon("matthew"), aliases: "bible scripture gospel کتێبی پیرۆز ბიბლია" },
  { id: "saints", href: "#saints", image: "/icons/basil.webp", aliases: "saints lives synaxarion پایەپیرۆزان წმინდანები" },
  { id: "books", href: "#books", image: icon("luke"), aliases: "books library pdf کتێب წიგნები" },
  { id: "calendar", href: "#calendar", image: icon("spyridon-tremithus"), aliases: "calendar feast fast ڕۆژژمێر კალენდარი" },
  { id: "fathers", href: "#fathers", image: "/icons/gregory-theologian.webp", aliases: "church fathers quotes باوکان მამები" },
  { id: "theology", href: "#doctrine", image: "/icons/gregory-nyssa.webp", aliases: "theology doctrine teaching faith عقیدە خوداناسی ღვთისმეტყველება" },
  { id: "councils", href: "#councils", image: icon("nicholas-myra"), aliases: "councils seven ecumenical synods ئەنجومەن კრებები" },
  { id: "prayers", href: "#prayers", image: icon("seraphim-sarov"), aliases: "prayers liturgy liturgical نوێژ دوعا ლოცვები" },
  { id: "reading", href: "#reading", image: "/icons/ephrem.webp", aliases: "reading writings literature خوێندنەوە საკითხავი" },
  { id: "history", href: "#history", image: icon("george-greatmartyr"), aliases: "orthodox history heritage church مێژوو ისტორია" },
  { id: "sources", href: "#sources", image: icon("mark"), aliases: "sources references سەرچاوە წყაროები" },
];

// The cards in the order they are shown, under plain headings.
const discoverGroups = [
  { ids: ["start"] },
  { title: "groupRead", ids: ["bible", "books", "reading", "fathers"] },
  { title: "groupLearn", ids: ["theology", "councils", "history"] },
  { title: "groupLife", ids: ["saints", "calendar", "prayers"] },
  { ids: ["sources"] },
];

const subjectIcons = {
  god: icon("john-theologian"), trinity: "/icons/gregory-theologian.webp", christ: icon("thomas"), history: "/icons/basil.webp",
  orthodoxy: "/icons/athanasius.webp", spiritual: icon("seraphim-sarov"), virtues: icon("mary-egypt"), prayer: icon("macarius-great"),
  fasting: "/icons/anthony.webp", heresies: icon("irenaeus-lyons"), protestantism: "/icons/chrysostom.webp", catholicism: icon("gregory-palamas"),
};
const railFathers = ["chrysostom", "basil", "gregory-theologian", "athanasius", "gregory-nyssa", "ephrem", "maximus", "isaac"];
const georgianCouncils = ["ნიკეა I", "კონსტანტინოპოლი I", "ეფესო", "ქალკედონი", "კონსტანტინოპოლი II", "კონსტანტინოპოლი III", "ნიკეა II"];
const localCouncils = {
  ka: georgianCouncils,
  ru: ["Никея I", "Константинополь I", "Эфес", "Халкидон", "Константинополь II", "Константинополь III", "Никея II"],
  kmr: ["Nîkea I", "Konstantînopolîs I", "Efesos", "Kalkêdon", "Konstantînopolîs II", "Konstantînopolîs III", "Nîkea II"],
};
const councilName = (council, index, language) =>
  language === "ckb" ? council.name[1] : localCouncils[language]?.[index] || council.name[0];

function RailHeading({ title, href, more }) {
  return <div className="discover-rail-head"><h2>{title}</h2>{href && <a href={href}>{more}</a>}</div>;
}

export function DiscoverPage({ language, hideHeading = false }) {
  const cms = useEditorial();
  const w = cms.words(discoverWords(language), "discover", language);
  const [search, setSearch] = useState("");
  const key = searchKey(search);
  const matches = discoverCategories.filter((card) =>
    searchKey(`${w[card.id]} ${w[`${card.id}Description`]} ${card.aliases}`).includes(key),
  );
  const counts = { saints: cms.ready ? cms.authors.length : saints.length, books: books.length, councils: councils.length };
  const subjects = topics.map((topic) => ({ ...topic, count: books.filter((book) => book.topics.includes(topic.id)).length })).filter((topic) => topic.count);
  return (
    <div className="discover-page" dir={language === "ckb" ? "rtl" : "ltr"}>
      {!hideHeading && <h1 id="discover-title" className="discover-title">{w.title}</h1>}
      <label className="discover-search">
        <Search size={22} aria-hidden="true" />
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={w.search} aria-label={w.search} autoComplete="off" />
      </label>
      {discoverGroups.map((group) => {
        const cards = group.ids.map((id) => matches.find((card) => card.id === id)).filter(Boolean);
        if (!cards.length) return null;
        return <section className="discover-group" key={group.ids[0]}>
          {group.title && <div className="discover-rail-head"><h2>{w[group.title]}</h2></div>}
          <div className="discover-categories">
            {cards.map((card) => (
              <a className={`discover-card discover-card-${card.id}`} key={card.id} href={card.href}>
                <img src={cms.text(`discover.images.${card.id}`, language, card.image)} alt="" aria-hidden="true" loading={card.id === "start" || card.id === "bible" ? "eager" : "lazy"} decoding="async" />
                <div className="discover-card-content">
                  <h2>{w[card.id]}{counts[card.id] > 0 && <bdi className="discover-count">{counts[card.id]}</bdi>}</h2>
                  <p>{w[`${card.id}Description`]}</p>
                </div>
              </a>
            ))}
          </div>
        </section>;
      })}
      {!matches.length && <p className="discover-empty" role="status">{w.empty}</p>}

      {!key && <>
        <RailHeading title={w.bySubject} href="#books" more={w.seeAll} />
        <ul className="discover-subjects">
          {subjects.map((topic) => (
            <li key={topic.id}><a href={`#books?topic=${topic.id}`}>
              <img src={subjectIcons[topic.id] || icon("paul")} alt="" loading="lazy" decoding="async" />
              <span>{topic[language] || topic.en}</span>
            </a></li>
          ))}
        </ul>

        <RailHeading title={w.fathersRail} href="#saints" more={w.seeAll} />
        <ul className="discover-rail discover-fathers">
          {railFathers.map((id) => {
            const saint = saints.find((item) => item.id === id);
            if (!saint) return null;
            return <li key={id}><a href={`#saint?id=${id}`}>
              <img src={`/icons/${id}.webp`} alt="" loading="lazy" decoding="async" />
              <span>{authorName({ slug: id, name_en: saint.en, name_ckb: saint.ckb }, language)}</span>
            </a></li>;
          })}
        </ul>

        <RailHeading title={w.councils} href="#councils" more={w.seeAll} />
        <ol className="discover-rail discover-councils">
          {councils.map((council, index) => (
            <li key={council.year}><a href="#councils">
              <bdi>{council.year}</bdi>
              <span>{councilName(council, index, language)}</span>
            </a></li>
          ))}
        </ol>
      </>}

      <div className="discover-secondary">
        <details className="discover-credits">
          <summary>{w.imageSources}</summary>
          <p>{w.iconSources}</p>
        </details>
      </div>
    </div>
  );
}

function CollectionState({ resource, language }) {
  const cms = useEditorial();
  const w = cms.words(discoverWords(language), "discover", language);
  const ew = useEditorialWords(language);
  return <div className={resource.error ? "error" : "empty"} role={resource.error ? "alert" : "status"}>
    <p>{resource.error ? w.loadError : ew.loading}</p>
    {resource.error && <button className="button secondary" onClick={resource.retry}>{ew.retry}</button>}
  </div>;
}

function DiscoverCollection({ language, history = false }) {
  const cms = useEditorial();
  const w = cms.words(discoverWords(language), "discover", language);
  const ew = useEditorialWords(language);
  const [page, setPage] = useState(1);
  const resource = useEditorialResource(history ? `/doctrines?category=history&page=${page}&limit=50` : `/writings?page=${page}&limit=50`);
  const items = resource.data?.items || [];
  return <div className="page heritage-page discover-collection">
    <a className="discover-back text-link" href="#discover">{w.back}</a>
    <header className="heritage-heading">
      <h1>{history ? w.history : w.reading}</h1>
      <p>{history ? w.historyDescription : w.readingDescription}</p>
    </header>
    {!history && <p><a className="button secondary" href="#fathers">{w.quotes}</a></p>}
    {!resource.data ? <CollectionState resource={resource} language={language} /> : <>
      {resource.error && <CollectionState resource={resource} language={language} />}
      <div className="lessons-grid discover-writing-list">
        {items.map((item) => <article className="lesson-card" key={item.id}>
          <h2><a href={history ? `#article?id=${encodeURIComponent(item.slug)}` : `#writing?id=${encodeURIComponent(item.id)}`}>{textFor(item, "title", language) || ew.missingTranslation}</a></h2>
          {!history && item.author && <p className="discover-writing-author"><a href={profileHref(item.author)}>{authorName(item.author, language)}</a></p>}
          {textFor(item, "subtitle", language) && <p className="editorial-verbatim">{textFor(item, "subtitle", language)}</p>}
          <a className="text-link" href={history ? `#article?id=${encodeURIComponent(item.slug)}` : `#writing?id=${encodeURIComponent(item.id)}`}>{ew.read}</a>
        </article>)}
      </div>
      {!items.length && <p className="empty" role="status">{history ? w.historyEmpty : w.readingEmpty}</p>}
      {resource.data.total > 50 && <div className="editorial-pagination">
        <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>{ew.previous}</button>
        <span>{page}</span>
        <button disabled={page * 50 >= resource.data.total} onClick={() => setPage((p) => p + 1)}>{ew.next}</button>
      </div>}
    </>}
  </div>;
}

export function ReadingLibrary({ language }) {
  return <DiscoverCollection language={language} />;
}

export function HistoryLibrary({ language }) {
  return <DiscoverCollection language={language} history />;
}
