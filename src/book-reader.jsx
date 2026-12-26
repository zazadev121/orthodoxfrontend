import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Download, X, ZoomIn, ZoomOut } from "lucide-react";

// Pages are shown as pictures (public/books/pages) because many phone browsers cannot display a PDF.
export function BookReader({ book, words, onClose }) {
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const scroller = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;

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
    </div>,
    document.body,
  );
}
