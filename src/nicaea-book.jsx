import React from "react";
import data from "./nicaea-content.json";
import english from "./nicaea-en.json";
import "./nicaea-book.css";

const notes = {
  kmr: "Ev pirtûkok niha bi kurdiya soranî ye.",
  ru: "Эта брошюра пока доступна на курдском языке сорани.",
  ka: "ეს წიგნაკი ამჟამად ხელმისაწვდომია ქურთულ სორანულ ენაზე.",
};
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// The English edition keeps the Sorani structure and swaps in translated titles, text, captions and highlights.
const inEnglish = (image) => ({ ...image, caption: english.captions[image.src] || image.caption });
const englishData = {
  hero: inEnglish(data.hero),
  keys: english.keys,
  terms: english.terms,
  parts: data.parts.map((part, i) => ({
    name: english.parts[i],
    sections: part.sections.map((s) => ({ ...s, ...english.sections[s.id], images: s.images?.map(inEnglish) })),
  })),
};
const editions = [data, englishData].map((book) => ({
  book,
  marks: new RegExp(`(${[...book.keys, ...book.terms].sort((a, b) => b.length - a.length).map(escape).join("|")})`),
}));

function highlight(text) {
  const { book, marks } = editions[/[a-z]{3} [a-z]/i.test(text) && !/[\u0600-\u06FF]{3}/.test(text) ? 1 : 0];
  return text.split(marks).map((piece, i) =>
    book.keys.includes(piece) ? <mark className="nb-key" key={i}>{piece}</mark>
      : book.terms.includes(piece) ? <span className="nb-term" key={i}>{piece}</span>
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
  const { blocks, id } = section;
  if (id === "n30") {
    const [meaning, intro, ...canons] = blocks;
    return (
      <>
        <p>{rich(meaning)}</p>
        <p>{rich(intro)}</p>
        <ol className="nb-canons">{canons.map((b, i) => <li key={i}>{rich(b)}</li>)}</ol>
      </>
    );
  }
  const from = blocks.findIndex((b) => b.startsWith("«باوەڕمان") || b.startsWith("“We believe"));
  const to = from < 0 ? -1 : blocks.findIndex((b, i) => i >= from && (b.endsWith("»") || b.endsWith("”")));
  // A bold question or camp name that opens a block becomes its own small heading; numbered examples become cards.
  const paragraph = (b, i) => {
    const lead = b.match(/^\*\*([^*]{4,70})\*\*\s*([\s\S]*)$/);
    if (lead && (/[؟?]$/.test(lead[1]) || lead[1].startsWith("بەرەی") || / group:/.test(lead[1]))) return (
      <React.Fragment key={i}>
        <h4>{lead[1]}</h4>
        {lead[2] && <p>{rich(lead[2])}</p>}
      </React.Fragment>
    );
    if (/^[«“]/.test(b) && b.length < 400) return <blockquote key={i}>{rich(b)}</blockquote>;
    return <p className={/^([١٢٣٤] |[1-4]\. )/.test(b) ? "nb-example" : undefined} key={i}>{rich(b)}</p>;
  };
  if (id !== "n21" || from < 0 || to < 0) return blocks.map(paragraph);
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
  const en = language === "en";
  const book = en ? englishData : data;
  return (
    <article className="page heritage-page nicaea-book" dir={en ? "ltr" : "rtl"} lang={en ? "en" : "ckb"}>
      <div className="nb-progress" aria-hidden="true" />
      <a className="text-link" href="/councils/">{en ? "← Councils" : "← ئەنجومەنەکان"}</a>
      <header className="nb-head">
        <h1>{en ? "The Council of Nicaea" : "ئەنجومەنی نیقیا"}</h1>
        <p>{en ? "The First Ecumenical Council, AD 325" : "ئەنجومەنی یەکەمی گشتی، ساڵی ٣٢٥"}</p>
        {notes[language] && <p className="nb-note" dir="auto" lang={language}>{notes[language]}</p>}
        <Figure image={book.hero} eager />
      </header>
      <nav className="nb-contents" aria-label={en ? "Contents" : "ناوەڕۆک"}>
        <h2>{en ? "Contents" : "ناوەڕۆک"}</h2>
        {book.parts.map((part) => (
          <details key={part.name}>
            <summary>{part.name}</summary>
            {part.sections.map((s) => <button type="button" key={s.id} onClick={() => jump(s.id)}>{s.title}</button>)}
          </details>
        ))}
      </nav>
      {book.parts.map((part) => (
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
