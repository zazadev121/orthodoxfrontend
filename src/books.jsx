import { localize } from "./localize.js";
import React, { useState } from "react";
import { BookOpen, Download, Headphones } from "lucide-react";
import { books, coverTones, shelves } from "./books-data.js";
import { topics } from "./book-topics.js";
import { BookReader } from "./book-reader.jsx";
import { AudioReader, audioWords } from "./audio-reader.jsx";
import { readPlace } from "./resume-place.js";
import "./books.css";

export const booksWords = {
  en: { title: "Books", short: "Books", intro: "Eastern Orthodox books to read here or keep on your phone.", read: "Read", download: "Download", empty: "The first books are on their way.", choose: "Choose a language", shelves: {"ckb": "Sorani", "kmr": "Kurmanji", "en": "English", "ru": "Russian", "ka": "Georgian"}, topics: "Topics", all: "All topics", noTopic: "No books on this topic yet.", close: "Close", smaller: "Smaller", larger: "Larger" },
  ckb: { title: "پەڕتووکەکان", short: "پەڕتووک", intro: "پەڕتووکی ئۆرتۆدۆکسی ڕۆم بۆ خوێندنەوە و داگرتن.", read: "خوێندنەوە", download: "داگرتن", empty: "یەکەم پەڕتووکەکان بەم زووانە دادەنرێن.", choose: "زمانێک هەڵبژێرە", shelves: {"ckb": "سۆرانی", "kmr": "کرمانجی", "en": "ئینگلیزی", "ru": "ڕووسی", "ka": "جۆرجی"}, topics: "بابەتەکان", all: "هەموو بابەتەکان", noTopic: "هێشتا هیچ پەڕتووکێک لەم بابەتەدا نییە.", close: "داخستن", smaller: "بچووککردنەوە", larger: "گەورەکردن" },
  ka: { title: "წიგნები", short: "წიგნები", intro: "მართლმადიდებლური წიგნები წასაკითხად და ჩამოსატვირთად.", read: "წაკითხვა", download: "ჩამოტვირთვა", empty: "პირველი წიგნები მალე დაემატება.", choose: "აირჩიეთ ენა", shelves: {"ckb": "სორანული", "kmr": "კურმანჯული", "en": "ინგლისური", "ru": "რუსული", "ka": "ქართული"}, topics: "თემები", all: "ყველა თემა", noTopic: "ამ თემაზე წიგნი ჯერ არ არის.", close: "დახურვა", smaller: "დაპატარავება", larger: "გადიდება" },
  ru: { title: "Книги", short: "Книги", intro: "Православные книги для чтения и скачивания.", read: "Читать", download: "Скачать", empty: "Первые книги скоро появятся.", choose: "Выберите язык", shelves: {"ckb": "Сорани", "kmr": "Курманджи", "en": "Английский", "ru": "Русский", "ka": "Грузинский"}, topics: "Темы", all: "Все темы", noTopic: "По этой теме книг пока нет.", close: "Закрыть", smaller: "Уменьшить", larger: "Увеличить" },
  kmr: { title: "Pirtûk", short: "Pirtûk", intro: "Pirtûkên Rum Ortodoks ji bo xwendin û daxistinê.", read: "Bixwîne", download: "Daxîne", empty: "Pirtûkên pêşîn di rê de ne.", choose: "Zimanekî hilbijêre", shelves: {"ckb": "Soranî", "kmr": "Kurmancî", "en": "Îngilîzî", "ru": "Rûsî", "ka": "Gurcî"}, topics: "Mijar", all: "Hemû mijar", noTopic: "Li ser vê mijarê hê pirtûk tune.", close: "Bigire", smaller: "Biçûk bike", larger: "Mezin bike" },
};
localize(booksWords);

// A cloth-bound cover drawn by the page, so every new PDF gets one without artwork of its own.
export function BookCover({ title, author, tone = "wine", language, image }) {
  if (image) return <div className="shelf-cover shelf-cover-art"><img src={image} alt="" loading="lazy" /></div>;
  return (
    <div className={`shelf-cover shelf-cover-${coverTones.includes(tone) ? tone : "wine"}`} lang={language} dir={language === "ckb" ? "rtl" : "ltr"}>
      <div className="shelf-cover-frame">
        {title && <strong>{title}</strong>}
        <img src="/kurdistan-cross-transparent.svg" alt="" width="64" height="64" />
        {author && <span>{author}</span>}
      </div>
    </div>
  );
}

export function BooksPage({ language }) {
  const w = booksWords[language] || booksWords.en;
  // A subject tapped on Discover arrives as #books?topic=…; open a shelf that has it.
  const [asked] = useState(() => new URLSearchParams(window.location.hash.split("?")[1]).get("topic") || "");
  // A book left open when the site was closed opens again.
  const [left] = useState(() => {
    const place = readPlace();
    const book = place && books.find((item) => item.id === place.book);
    return book ? { type: place.type, book } : null;
  });
  const [shelf, setShelf] = useState(() => {
    if (left) return left.book.language;
    const has = (id) => books.some((book) => book.language === id && (!asked || book.topics.includes(asked)));
    return [language, "kmr", "ckb"].find(has) || "kmr";
  });
  const [topic, setTopic] = useState(asked);
  const [reading, setReading] = useState(left?.type === "book" ? left.book : null);
  const [listening, setListening] = useState(left?.type === "audio" && left.book.audio ? left.book : null);
  const listen = (audioWords[language] || audioWords.en).listen;
  const onShelf = books.filter((book) => book.language === shelf);
  const shown = onShelf.filter((book) => !topic || book.topics.includes(topic));
  return (
    <section className="page books-page">
      <header className="books-head">
        <img src="/kurdistan-cross-transparent.svg" alt="" width="52" height="52" />
        <h1>{w.title}</h1>
        <p>{w.intro}</p>
      </header>
      <div className="books-tabs" role="group" aria-label={w.choose}>
        {shelves.map((id) => (
          <button key={id} type="button" aria-pressed={shelf === id} onClick={() => { setShelf(id); setTopic(""); }}>
            {w.shelves[id]}<bdi>{books.filter((book) => book.language === id).length}</bdi>
          </button>
        ))}
      </div>
      {onShelf.length > 0 && (
        <div className="books-topics">
          <h2>{w.topics}</h2>
          <div role="group" aria-label={w.topics}>
            {[{ id: "" }, ...topics].map((item) => {
              const count = item.id ? onShelf.filter((book) => book.topics.includes(item.id)).length : onShelf.length;
              return (
                <button key={item.id || "all"} type="button" aria-pressed={topic === item.id} disabled={!count} onClick={() => setTopic(item.id)}>
                  {item.id ? item[language] || item.en : w.all}<bdi>{count}</bdi>
                </button>
              );
            })}
          </div>
        </div>
      )}
      {shown.length === 0 ? (
        <div className="books-empty">
          <div className="books-shelf" aria-hidden="true">
            {coverTones.map((tone) => <BookCover key={tone} tone={tone} />)}
          </div>
          <p>{onShelf.length ? w.noTopic : w.empty}</p>
        </div>
      ) : (
        <ul className="books-grid" key={`${shelf}-${topic}`}>
          {shown.map((book) => (
            <li key={book.id}>
              <button type="button" className="shelf-cover-link" onClick={() => setReading(book)} aria-label={`${w.read}: ${book.title}`}>
                <BookCover title={book.title} author={book.author} tone={book.cover} language={book.language} image={book.image} />
              </button>
              <h2 dir="auto" lang={book.language}>{book.title}</h2>
              <p dir="auto" lang={book.language}>{book.author}{book.translator && <small>{book.translator}</small>}</p>
              <div className="book-actions">
                {book.audio && <button type="button" className="book-listen" onClick={() => setListening(book)}><Headphones size={18} />{listen}</button>}
                <button type="button" className="book-read" onClick={() => setReading(book)}><BookOpen size={18} />{w.read}</button>
                <a className="book-download" href={book.file} download={`${book.id}.pdf`}>
                  <Download size={18} />{w.download}{book.size && <bdi>{book.size}</bdi>}
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
      {reading && <BookReader book={reading} language={language} words={w} onClose={() => setReading(null)} />}
      {listening && <AudioReader book={listening} language={language} onClose={() => setListening(null)} />}
    </section>
  );
}
