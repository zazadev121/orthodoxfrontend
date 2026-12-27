import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { localize } from "./localize.js";
import { AWAY_LONG_ENOUGH } from "./resume-place.js";
import "./welcome-back.css";

export const welcomeWords = {
  en: { messages: ["Welcome back, dear one. Keep on reading.", "There you are. I knew you would come back. Carry on from where you stopped.", "You are back at last. I could hardly wait. Come, let us read."], listen: ["Welcome back, dear one. Keep on listening.", "There you are. I knew you would come back. Carry on from where you stopped.", "You are back at last. I could hardly wait. Come, let us listen."], resume: "Carry on", start: "From the beginning" },
  ckb: { messages: ["بەخێربێیتەوە گیانە بەردەوام بە لە خوێندنەوە", "ئەوەتای هاتیتەوە دەمزانی دێیتەوە دەی لەو شوێنەوە دەست پێ بکەوە کە وەستایت", "لە کۆتاییدا هاتیتەوە خۆ ئۆقڕەم نەما دەی با بخوێنینەوە"], listen: ["بەخێربێیتەوە گیانە بەردەوام بە لە گوێگرتن", "ئەوەتای هاتیتەوە دەمزانی دێیتەوە دەی لەو شوێنەوە دەست پێ بکەوە کە وەستایت", "لە کۆتاییدا هاتیتەوە خۆ ئۆقڕەم نەما دەی با گوێ بگرین"], resume: "بەردەوام بە", start: "لە سەرەتاوە" },
  ru: { messages: ["С возвращением, дорогой. Читайте дальше.", "Вот вы и вернулись. Я знал, что вернётесь. Продолжайте с того места, где остановились.", "Наконец-то вы вернулись. Давайте читать."], listen: ["С возвращением, дорогой. Слушайте дальше.", "Вот вы и вернулись. Я знал, что вернётесь. Продолжайте с того места, где остановились.", "Наконец-то вы вернулись. Давайте слушать."], resume: "Продолжить", start: "С начала" },
  ka: { messages: ["კეთილი იყოს თქვენი დაბრუნება. განაგრძეთ კითხვა.", "აი, დაბრუნდით. ვიცოდი, რომ დაბრუნდებოდით. განაგრძეთ იქიდან, სადაც შეჩერდით.", "როგორც იქნა დაბრუნდით. მოდით, ვიკითხოთ."], listen: ["კეთილი იყოს თქვენი დაბრუნება. განაგრძეთ მოსმენა.", "აი, დაბრუნდით. ვიცოდი, რომ დაბრუნდებოდით. განაგრძეთ იქიდან, სადაც შეჩერდით.", "როგორც იქნა დაბრუნდით. მოდით, მოვუსმინოთ."], resume: "გაგრძელება", start: "თავიდან" },
  kmr: { messages: ["Tu bi xêr hatî, delalê min. Xwendina xwe bidomîne.", "Va tu vegeriyayî. Min dizanî tu yê vegerî. Ji cihê ku rawestiyayî bidomîne.", "Dawiyê tu vegeriyayî. De were em bixwînin."], listen: ["Tu bi xêr hatî, delalê min. Guhdariya xwe bidomîne.", "Va tu vegeriyayî. Min dizanî tu yê vegerî. Ji cihê ku rawestiyayî bidomîne.", "Dawiyê tu vegeriyayî. De were em guhdarî bikin."], resume: "Bidomîne", start: "Ji destpêkê" },
};
localize(welcomeWords);

// Each greeting takes the next message, so the same words do not come twice in a row.
function nextTurn() {
  try {
    const turn = Number(localStorage.getItem("welcome-turn")) || 0;
    localStorage.setItem("welcome-turn", String(turn + 1));
    return turn;
  } catch { return 0; }
}

// Shown when a reader opens on a kept place, and again after a long absence with the page still open.
export function WelcomeBack({ language, returning, listening = false, onResume, onStart }) {
  const w = welcomeWords[language] || welcomeWords.en;
  const [turn, setTurn] = useState(null);
  const button = useRef(null);
  const greeted = useRef(false);

  useEffect(() => {
    if (returning && !greeted.current) { greeted.current = true; setTurn(nextTurn()); }
  }, [returning]);

  useEffect(() => {
    let left = 0;
    const look = () => {
      if (document.visibilityState === "hidden") left = Date.now();
      else if (left && Date.now() - left > AWAY_LONG_ENOUGH) { left = 0; setTurn(nextTurn()); }
    };
    document.addEventListener("visibilitychange", look);
    return () => document.removeEventListener("visibilitychange", look);
  }, []);

  useEffect(() => {
    if (turn === null) return;
    button.current?.focus();
    const key = (event) => { if (event.key === "Escape") { event.stopImmediatePropagation(); setTurn(null); } };
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  }, [turn]);

  if (turn === null) return null;
  const messages = listening ? w.listen : w.messages;
  return createPortal(
    <div className="welcome-back" onPointerDown={(event) => { if (event.target === event.currentTarget) setTurn(null); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="welcome-back-words">
        <img src="/kurdistan-cross-transparent.svg" alt="" width="46" height="46" />
        <p id="welcome-back-words" dir="auto">{messages[turn % messages.length]}</p>
        <button ref={button} type="button" className="welcome-resume" onClick={() => { setTurn(null); onResume?.(); }}>{w.resume}</button>
        {onStart && <button type="button" onClick={() => { setTurn(null); onStart(); }}>{w.start}</button>}
      </div>
    </div>,
    document.body,
  );
}
