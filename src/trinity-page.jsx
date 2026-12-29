import React from "react";
import data from "./trinity-content.json";
import "./nicaea-book.css";

const notes = {
  kmr: "Ev nivîs niha bi kurdiya soranî ye.",
  ru: "Эта работа пока доступна на курдском языке сорани.",
  ka: "ეს ნაშრომი ამჟამად ხელმისაწვდომია ქურთულ სორანულ ენაზე.",
};
const tags = { h3: "h3", p: "p", q: "blockquote" };

export function TrinityPage({ language }) {
  const en = language === "en";
  const book = en ? data.en : data.ckb;
  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <article className="page heritage-page nicaea-book" dir={en ? "ltr" : "rtl"} lang={en ? "en" : "ckb"}>
      <div className="nb-progress" aria-hidden="true" />
      <a className="text-link" href="#doctrine">{en ? "← Theology" : "← خوداناسی"}</a>
      <header className="nb-head">
        <h1>{book.title}</h1>
        {notes[language] && <p className="nb-note" dir="auto" lang={language}>{notes[language]}</p>}
      </header>
      <nav className="nb-contents" aria-label={en ? "Contents" : "ناوەڕۆک"}>
        <h2>{en ? "Contents" : "ناوەڕۆک"}</h2>
        {book.parts.map((part) => <button type="button" key={part.id} onClick={() => jump(part.id)}>{part.title}</button>)}
      </nav>
      {book.parts.map((part) => (
        <section id={part.id} key={part.id} className="nb-part">
          <h2 className="nb-part-name">{part.title}</h2>
          {part.blocks.map((block, i) => React.createElement(tags[block.t], { key: i }, block.x))}
        </section>
      ))}
    </article>
  );
}
