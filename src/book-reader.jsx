import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Download, Play, Square, X, ZoomIn, ZoomOut } from "lucide-react";
import { respell, sentences } from "./kurmanji-voice.js";

// Pages are shown as pictures (public/books/pages) because many phone browsers cannot display a PDF.
export function BookReader({ book, words, autoPlay, onClose }) {
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const scroller = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;

  const [text, setText] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [notice, setNotice] = useState("");
  const run = useRef(0); // changes whenever reading stops, so an old voice cannot carry on

  const stop = () => {
    run.current += 1;
    window.speechSynthesis?.cancel();
    setPlaying(false);
  };

  const read = (from, pages = text) => {
    const synth = window.speechSynthesis;
    if (!synth) { setNotice(words.noSpeech); return; }
    stop();
    const voices = synth.getVoices();
    const voice = voices.find((item) => /^tr/i.test(item.lang));
    if (!voice && voices.length) { setNotice(words.noVoice); return; }
    setNotice(words.voiceNote);
    setPlaying(true);
    const id = run.current;
    const readPage = (number) => {
      if (id !== run.current) return;
      if (number > book.pages) { setPlaying(false); return; }
      scroller.current?.querySelectorAll("img")[number - 1]?.scrollIntoView({ block: "start" });
      const queue = sentences(pages[number - 1] || "");
      const next = (index) => {
        if (id !== run.current) return;
        if (index >= queue.length) { readPage(number + 1); return; }
        const speech = new SpeechSynthesisUtterance(respell(queue[index]));
        speech.lang = "tr-TR";
        if (voice) speech.voice = voice;
        speech.rate = 0.82; // slow and a little low, for a calm reading
        speech.pitch = 0.8;
        speech.onend = () => next(index + 1);
        speech.onerror = () => { if (id === run.current) setPlaying(false); };
        synth.speak(speech);
      };
      next(0);
    };
    readPage(from);
  };

  useEffect(() => {
    let current = true;
    window.speechSynthesis?.getVoices();
    fetch(`/books/text/${book.id}.json`)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(response.status))))
      .then((pages) => { if (current) { setText(pages); if (autoPlay) read(1, pages); } })
      .catch(() => { if (current) setNotice(words.noText); });
    return () => { current = false; run.current += 1; window.speechSynthesis?.cancel(); };
  }, [book.id]);

  // The phone's back button closes the book instead of leaving the Books page.
  useEffect(() => {
    if (!window.history.state?.book) window.history.pushState({ book: book.id }, "");
    const back = () => close.current();
    const key = (event) => { if (event.key === "Escape") window.history.back(); };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("popstate", back);
    window.addEventListener("keydown", key);
    scroller.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("popstate", back);
      window.removeEventListener("keydown", key);
    };
  }, [book.id]);

  const onScroll = () => {
    const box = scroller.current;
    const middle = box.getBoundingClientRect().top + box.clientHeight / 2;
    const images = box.querySelectorAll("img");
    let current = 1;
    images.forEach((image, index) => { if (image.getBoundingClientRect().top <= middle) current = index + 1; });
    setPage(current);
  };

  const [width, height] = book.pageSize;
  return createPortal(
    <div className="book-reader" role="dialog" aria-modal="true" aria-label={book.title}>
      <div className="book-reader-bar" dir="ltr">
        <button type="button" aria-label={words.close} onClick={() => window.history.back()}><X size={22} /></button>
        <div>
          <strong dir="auto" lang={book.language}>{book.title}</strong>
          <span>{page} / {book.pages}</span>
        </div>
        <button type="button" className="book-reader-play" aria-label={playing ? words.stop : words.play} disabled={!text} onClick={() => (playing ? stop() : read(page))}>
          {playing ? <Square size={18} /> : <Play size={20} />}
        </button>
        <button type="button" aria-label={words.smaller} disabled={zoom <= 1} onClick={() => setZoom(zoom - 0.5)}><ZoomOut size={20} /></button>
        <button type="button" aria-label={words.larger} disabled={zoom >= 3} onClick={() => setZoom(zoom + 0.5)}><ZoomIn size={20} /></button>
        <a href={book.file} download={`${book.id}.pdf`} aria-label={words.download}><Download size={20} /></a>
      </div>
      {notice && <p className="book-reader-note" role="status">{notice}</p>}
      <div className="book-reader-pages" dir="ltr" ref={scroller} onScroll={onScroll} tabIndex={-1}>
        {Array.from({ length: book.pages }, (_, index) => (
          <img key={index} src={`/books/pages/${book.id}/${index + 1}.webp`} alt={`${index + 1} / ${book.pages}`}
            width={width} height={height} loading={index < 2 ? "eager" : "lazy"} style={{ "--zoom": zoom }} />
        ))}
      </div>
    </div>,
    document.body,
  );
}
