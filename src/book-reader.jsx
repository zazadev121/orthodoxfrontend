import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Download, X, ZoomIn, ZoomOut } from "lucide-react";
import { forgetPlace, keepPlace } from "./resume-place.js";
import { WelcomeBack } from "./welcome-back.jsx";

// Pages are shown as pictures (public/books/pages) because many phone browsers cannot display a PDF.
// The page in the middle of the screen and how far down it the reader is.
function savedSpot(id) {
  try { const spot = JSON.parse(localStorage.getItem(`book-place:${id}`)); return Number.isFinite(spot?.page) && Number.isFinite(spot?.part) ? spot : null; } catch { return null; }
}

export function BookReader({ book, language, words, onClose }) {
  const [saved] = useState(() => savedSpot(book.id));
  const [page, setPage] = useState(saved?.page || 1);
  const [zoom, setZoom] = useState(1);
  const scroller = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;

  // The phone's back button closes the book instead of leaving the Books page.
  useEffect(() => {
    if (!window.history.state?.book) window.history.pushState({ book: book.id }, "");
    const back = () => { forgetPlace("book"); close.current(); };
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

  // Back to the kept spot. The pictures carry their size, so the pages are already their full height.
  useEffect(() => {
    keepPlace({ type: "book", book: book.id });
    const box = scroller.current;
    const image = saved && box.querySelectorAll("img")[saved.page - 1];
    if (image) box.scrollTop += image.getBoundingClientRect().top + saved.part * image.getBoundingClientRect().height - (box.getBoundingClientRect().top + box.clientHeight / 2);
  }, [book.id]);

  const onScroll = () => {
    const box = scroller.current;
    const middle = box.getBoundingClientRect().top + box.clientHeight / 2;
    const images = box.querySelectorAll("img");
    let current = 1;
    images.forEach((image, index) => { if (image.getBoundingClientRect().top <= middle) current = index + 1; });
    setPage(current);
    const shown = images[current - 1].getBoundingClientRect();
    const part = Math.min(Math.max((middle - shown.top) / (shown.height || 1), 0), 1);
    try {
      if (box.scrollTop < 40) localStorage.removeItem(`book-place:${book.id}`);
      else localStorage.setItem(`book-place:${book.id}`, JSON.stringify({ page: current, part }));
    } catch { /* storage may be blocked */ }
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
        <button type="button" aria-label={words.smaller} disabled={zoom <= 1} onClick={() => setZoom(zoom - 0.5)}><ZoomOut size={20} /></button>
        <button type="button" aria-label={words.larger} disabled={zoom >= 3} onClick={() => setZoom(zoom + 0.5)}><ZoomIn size={20} /></button>
        <a href={book.file} download={`${book.id}.pdf`} aria-label={words.download}><Download size={20} /></a>
      </div>
      <div className="book-reader-pages" dir="ltr" ref={scroller} onScroll={onScroll} tabIndex={-1}>
        {Array.from({ length: book.pages }, (_, index) => (
          <img key={index} src={`/books/pages/${book.id}/${index + 1}.webp`} alt={`${index + 1} / ${book.pages}`}
            width={width} height={height} loading={index < 2 ? "eager" : "lazy"} style={{ "--zoom": zoom }} />
        ))}
      </div>
      <WelcomeBack language={language} returning={!!saved} onStart={() => scroller.current.scrollTo(0, 0)} />
    </div>,
    document.body,
  );
}
