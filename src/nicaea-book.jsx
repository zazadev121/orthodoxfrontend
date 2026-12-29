import React from "react";
import data from "./nicaea-content.json";
import "./nicaea-book.css";

const notes = {
  en: "This booklet is currently available in Sorani Kurdish.",
  kmr: "Ev pirtûkok niha bi kurdiya soranî ye.",
  ru: "Эта брошюра пока доступна на курдском языке сорани.",
  ka: "ეს წიგნაკი ამჟამად ხელმისაწვდომია ქურთულ სორანულ ენაზე.",
};
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const marks = new RegExp(`(${[...data.keys, ...data.terms].sort((a, b) => b.length - a.length).map(escape).join("|")})`);

function highlight(text) {
  return text.split(marks).map((piece, i) =>
    data.keys.includes(piece) ? <mark className="nb-key" key={i}>{piece}</mark>
      : data.terms.includes(piece) ? <span className="nb-term" key={i}>{piece}</span>
      : piece);
}
// "**" pairs carry the bold text of the original booklet.
const rich = (text) => text.split("**").map((piece, i) =>
  i % 2 ? <strong key={i}>{highlight(piece)}</strong> : <React.Fragment key={i}>{highlight(piece)}</React.Fragment>);

function Figure({ image, eager }) {
  return (
    <figure>
      <span className="nb-frame" style={{ "--art": `url("${image.src}")` }}>
        <img src={image.src} alt={image.caption} loading={eager ? "eager" : "lazy"} />
      </span>
      <figcaption>
        {image.caption}
        <a href={image.source} target="_blank" rel="noreferrer" dir="ltr">Wikimedia Commons, {image.license}</a>
      </figcaption>
    </figure>
  );
}

function Blocks({ section }) {
  const { blocks, title } = section;
  if (title.startsWith("بیست زاگۆن")) {
    const [meaning, intro, ...canons] = blocks;
    return (
      <>
        <p>{rich(meaning)}</p>
        <p>{rich(intro)}</p>
        <ol className="nb-canons">{canons.map((b, i) => <li key={i}>{rich(b)}</li>)}</ol>
      </>
    );
  }
  const from = blocks.findIndex((b) => b.startsWith("«باوەڕمان"));
  const to = from < 0 ? -1 : blocks.findIndex((b, i) => i >= from && b.endsWith("»"));
  // A bold question or camp name that opens a block becomes its own small heading; numbered examples become cards.
  const paragraph = (b, i) => {
    const lead = b.match(/^\*\*([^*]{4,70})\*\*\s*([\s\S]*)$/);
    if (lead && (lead[1].endsWith("؟") || lead[1].startsWith("بەرەی"))) return (
      <React.Fragment key={i}>
        <h4>{lead[1]}</h4>
        {lead[2] && <p>{rich(lead[2])}</p>}
      </React.Fragment>
    );
    if (b.startsWith("«") && b.length < 400) return <blockquote key={i}>{rich(b)}</blockquote>;
    return <p className={/^[١٢٣٤] /.test(b) ? "nb-example" : undefined} key={i}>{rich(b)}</p>;
  };
  if (title !== "باوەڕنامە" || from < 0 || to < 0) return blocks.map(paragraph);
  return (
    <>
      {blocks.slice(0, from).map(paragraph)}
      <div className="nb-creed">{blocks.slice(from, to + 1).map((b, i) => <p key={i}>{rich(b)}</p>)}</div>
      {blocks.slice(to + 1).map((b, i) => paragraph(b, `after-${i}`))}
    </>
  );
}

export function NicaeaBook({ language }) {
  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <article className="page heritage-page nicaea-book" dir="rtl" lang="ckb">
      <div className="nb-progress" aria-hidden="true" />
      <a className="text-link" href="/councils/">← ئەنجومەنەکان</a>
      <header className="nb-head">
        <h1>ئەنجومەنی نیقیا</h1>
        <p>ئەنجومەنی یەکەمی گشتی، ساڵی ٣٢٥</p>
        {notes[language] && <p className="nb-note" dir="auto" lang={language}>{notes[language]}</p>}
        <Figure image={data.hero} eager />
      </header>
      <nav className="nb-contents" aria-label="ناوەڕۆک">
        <h2>ناوەڕۆک</h2>
        {data.parts.map((part) => (
          <details key={part.name}>
            <summary>{part.name}</summary>
            {part.sections.map((s) => <button type="button" key={s.id} onClick={() => jump(s.id)}>{s.title}</button>)}
          </details>
        ))}
      </nav>
      {data.parts.map((part) => (
        <div className="nb-part" key={part.name}>
          <h2 className="nb-part-name">{part.name}</h2>
          {part.sections.map((section) => (
            <section id={section.id} key={section.id}>
              <h3>{section.title}</h3>
              {section.images && <div className="nb-figures">{section.images.map((image) => <Figure image={image} key={image.src} />)}</div>}
              <Blocks section={section} />
            </section>
          ))}
        </div>
      ))}
    </article>
  );
}
