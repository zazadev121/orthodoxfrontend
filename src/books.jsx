import React from "react";
import { BookOpen, Download } from "lucide-react";
import { books, coverTones } from "./books-data.js";
import "./books.css";

export const booksWords = {
  en: { title: "Books", short: "Books", intro: "Orthodox books to read here or keep on your phone.", read: "Read", download: "Download", empty: "The first books are on their way." },
  ckb: { title: "پەڕتووکەکان", short: "پەڕتووک", intro: "پەڕتووکی ئۆرتۆدۆکسی بۆ خوێندنەوە و داگرتن.", read: "خوێندنەوە", download: "داگرتن", empty: "یەکەم پەڕتووکەکان بەم زووانە دادەنرێن." },
  ka: { title: "წიგნები", short: "წიგნები", intro: "მართლმადიდებლური წიგნები წასაკითხად და ჩამოსატვირთად.", read: "წაკითხვა", download: "ჩამოტვირთვა", empty: "პირველი წიგნები მალე დაემატება." },
  ru: { title: "Книги", short: "Книги", intro: "Православные книги для чтения и скачивания.", read: "Читать", download: "Скачать", empty: "Первые книги скоро появятся." },
  kmr: { title: "Pirtûk", short: "Pirtûk", intro: "Pirtûkên Ortodoks ji bo xwendin û daxistinê.", read: "Bixwîne", download: "Daxîne", empty: "Pirtûkên pêşîn di rê de ne." },
};

// A cloth-bound cover drawn by the page, so every new PDF gets one without artwork of its own.
export function BookCover({ title, author, tone = "wine", language }) {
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
  return (
    <section className="page books-page">
      <header className="books-head">
        <img src="/kurdistan-cross-transparent.svg" alt="" width="52" height="52" />
        <h1>{w.title}</h1>
        <p>{w.intro}</p>
      </header>
      {books.length === 0 ? (
        <div className="books-empty">
          <div className="books-shelf" aria-hidden="true">
            {coverTones.map((tone) => <BookCover key={tone} tone={tone} />)}
          </div>
          <p>{w.empty}</p>
        </div>
      ) : (
        <ul className="books-grid">
          {books.map((book) => (
            <li key={book.id}>
              <a className="shelf-cover-link" href={book.file} target="_blank" rel="noopener" aria-label={`${w.read}: ${book.title}`}>
                <BookCover title={book.title} author={book.author} tone={book.cover} language={book.language} />
              </a>
              <h2 dir="auto">{book.title}</h2>
              <p dir="auto">{book.author}</p>
              <div className="book-actions">
                <a className="book-read" href={book.file} target="_blank" rel="noopener"><BookOpen size={18} />{w.read}</a>
                <a className="book-download" href={book.file} download>
                  <Download size={18} />{w.download}{book.size && <bdi>{book.size}</bdi>}
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
