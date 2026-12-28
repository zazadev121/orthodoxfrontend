import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronsLeft, ChevronsRight, LocateFixed, Moon, Pause, Play, RotateCcw, RotateCw, Settings2, X } from "lucide-react";
import { localize } from "./localize.js";
import { forgetPlace, keepPlace } from "./resume-place.js";
import { WelcomeBack } from "./welcome-back.jsx";
import "./audio-reader.css";

export const audioWords = {
  en: { listen: "Listen", play: "Play", pause: "Pause", settings: "Reading settings", colour: "Highlight colour", custom: "Own colour", style: "Highlight style", ink: "Coloured text", marker: "Marker", theme: "Page", night: "Night", paper: "Parchment", day: "White", size: "Text size", spacing: "Line spacing", speed: "Speed", sleep: "Sleep timer", off: "Off", minutes: "min", follow: "Back to the voice", back: "Back 15 seconds", forward: "Forward 15 seconds", previous: "Previous sentence", next: "Next sentence", position: "Position", fix: "Highlight timing", earlier: "Earlier", later: "Later", hint: "Tap any sentence to hear it from there.", loading: "Opening the book…", failed: "The audiobook could not be loaded. Close it and try again.", close: "Close" },
  ckb: { listen: "گوێگرتن", play: "لێدان", pause: "وەستاندن", settings: "ڕێکخستنی خوێندنەوە", colour: "ڕەنگی دەقی خوێندراوە", custom: "ڕەنگی خۆت", style: "شێوازی دیاریکردن", ink: "ڕەنگی نووسین", marker: "ڕەنگی پشتەوە", theme: "لاپەڕە", night: "شەو", paper: "پێستە", day: "سپی", size: "قەبارەی نووسین", spacing: "بۆشایی دێڕەکان", speed: "خێرایی", sleep: "کاتی خەوتن", off: "کوژاوە", minutes: "خولەک", follow: "گەڕانەوە بۆ لای دەنگەکە", back: "١٥ چرکە بۆ دواوە", forward: "١٥ چرکە بۆ پێشەوە", previous: "ڕستەی پێشوو", next: "ڕستەی داهاتوو", position: "شوێنی دەنگ", fix: "کاتی دیاریکردن", earlier: "زووتر", later: "درەنگتر", hint: "دەست لە هەر ڕستەیەک بدە تا لەوێوە گوێی لێ بگریت", loading: "کتێبەکە دەکرێتەوە…", failed: "ئاودیۆ بووکەکە نەکرایەوە. دایبخە و دووبارە هەوڵ بدەوە.", close: "داخستن" },
  ru: { listen: "Слушать", play: "Слушать", pause: "Пауза", settings: "Настройки чтения", colour: "Цвет выделения", custom: "Свой цвет", style: "Стиль выделения", ink: "Цветной текст", marker: "Маркер", theme: "Страница", night: "Ночь", paper: "Пергамент", day: "Белая", size: "Размер текста", spacing: "Интервал", speed: "Скорость", sleep: "Таймер сна", off: "Выкл.", minutes: "мин", follow: "Вернуться к голосу", back: "Назад на 15 секунд", forward: "Вперёд на 15 секунд", previous: "Предыдущее предложение", next: "Следующее предложение", position: "Позиция", fix: "Время выделения", earlier: "Раньше", later: "Позже", hint: "Нажмите на предложение, чтобы слушать с него.", loading: "Книга открывается…", failed: "Не удалось загрузить аудиокнигу. Закройте и попробуйте снова.", close: "Закрыть" },
  ka: { listen: "მოსმენა", play: "დაკვრა", pause: "პაუზა", settings: "კითხვის პარამეტრები", colour: "მონიშვნის ფერი", custom: "საკუთარი ფერი", style: "მონიშვნის სტილი", ink: "ფერადი ტექსტი", marker: "მარკერი", theme: "გვერდი", night: "ღამე", paper: "პერგამენტი", day: "თეთრი", size: "ტექსტის ზომა", spacing: "სტრიქონთაშორისი", speed: "სიჩქარე", sleep: "ძილის ტაიმერი", off: "გამორთული", minutes: "წთ", follow: "ხმასთან დაბრუნება", back: "15 წამით უკან", forward: "15 წამით წინ", previous: "წინა წინადადება", next: "შემდეგი წინადადება", position: "პოზიცია", fix: "მონიშვნის დრო", earlier: "ადრე", later: "გვიან", hint: "შეეხეთ წინადადებას, რომ იქიდან მოისმინოთ.", loading: "წიგნი იხსნება…", failed: "აუდიოწიგნი ვერ ჩაიტვირთა. დახურეთ და სცადეთ თავიდან.", close: "დახურვა" },
  kmr: { listen: "Guhdarî bike", play: "Lêxe", pause: "Rawestîne", settings: "Mîhengên xwendinê", colour: "Rengê nîşankirinê", custom: "Rengê te", style: "Awayê nîşankirinê", ink: "Nivîsa rengîn", marker: "Paşperdeya rengîn", theme: "Rûpel", night: "Şev", paper: "Pêste", day: "Spî", size: "Mezinahiya nivîsê", spacing: "Navbera rêzan", speed: "Lez", sleep: "Demjimêra xewê", off: "Girtî", minutes: "deq", follow: "Vegere cihê deng", back: "15 çirke paş", forward: "15 çirke pêş", previous: "Hevoka berê", next: "Hevoka pêş", position: "Cihê deng", fix: "Dema nîşankirinê", earlier: "Zûtir", later: "Derengtir", hint: "Li hevokekê bixe da ku ji wir guhdarî bikî.", loading: "Pirtûk vedibe…", failed: "Pirtûka dengî venebû. Bigire û dîsa biceribîne.", close: "Bigire" },
};
localize(audioWords);

// Said before the book itself, on screen at the top of every audiobook.
const publisherNote = {
  ckb: "ئەم کتێبە لەلایەن دەزگای بڵاوکردنەوەی RumOrthodox وەرگێڕدراوە و ئامادەکراوە کە ئامانجی بڵاوکردنەوەی ڕووناکیی ئینجیلە بە زمانی کوردی",
  kmr: "Ev pirtûk ji aliyê weşanxaneya RumOrthodox ve hatiye wergerandin û amadekirin. Armanca wê belavkirina ronahiya Încîlê bi zimanê kurdî ye.",
};

const colours = {
  night: ["#f0c15c", "#ff8a7a", "#8fd39a", "#86c5f4", "#f49a4f", "#63d6c6"],
  paper: ["#8a5a00", "#a3231f", "#1f6b3a", "#14568f", "#a84a00", "#00685f"],
  day: ["#8a5a00", "#b3211d", "#1b7340", "#0b5cad", "#b25000", "#00736a"],
};
const speeds = [0.75, 0.9, 1, 1.15, 1.3, 1.5, 1.75, 2];
const defaults = { theme: "night", colour: 0, style: "ink", size: 21, spacing: 2, speed: 1, offset: 0 };

const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage may be blocked */ } };
const clock = (seconds) => {
  const s = Math.max(0, Math.floor(seconds));
  const rest = `${String(Math.floor(s / 60) % 60).padStart(s >= 3600 ? 2 : 1, "0")}:${String(s % 60).padStart(2, "0")}`;
  return s >= 3600 ? `${Math.floor(s / 3600)}:${rest}` : rest;
};

export function AudioReader({ book, language, onClose }) {
  const w = audioWords[language] || audioWords.en;
  const audio = useRef(null);
  const scroller = useRef(null);
  const resumeAt = useRef(load(`audio-place:${book.id}`, 0));
  const close = useRef(onClose);
  const wasCalm = useRef(false);
  close.current = onClose;
  const [text, setText] = useState(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(resumeAt.current);
  const [duration, setDuration] = useState(0);
  const [prefs, setPrefs] = useState(() => ({ ...defaults, ...load("audio-prefs", {}) }));
  const [panel, setPanel] = useState(false);
  const [follow, setFollow] = useState(true);
  const [calm, setCalm] = useState(false);
  const [sleep, setSleep] = useState(0);
  const [touched, setTouched] = useState(0);

  const set = (patch) => setPrefs((old) => { const next = { ...old, ...patch }; save("audio-prefs", next); return next; });

  useEffect(() => {
    let live = true;
    fetch(book.readAlong)
      .then((response) => { if (!response.ok) throw new Error(response.status); return response.json(); })
      .then((data) => { if (live) setText(data); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [book.readAlong]);

  const sentences = useMemo(() => (text ? text.paragraphs.flat() : []), [text]);
  const length = duration || text?.duration || 0;

  // The last sentence that has started; the highlight stays on it through the pause that follows.
  const current = useMemo(() => {
    const at = time - prefs.offset + 0.15;
    let low = 0, high = sentences.length - 1;
    while (low < high) {
      const middle = (low + high + 1) >> 1;
      if (sentences[middle][0] <= at) low = middle; else high = middle - 1;
    }
    return low;
  }, [sentences, time, prefs.offset]);

  useEffect(() => { keepPlace({ type: "audio", book: book.id }); }, [book.id]);

  // The phone's back button closes the book instead of leaving the Books page.
  useEffect(() => {
    if (!window.history.state?.book) window.history.pushState({ book: book.id }, "");
    const back = () => { forgetPlace("audio"); close.current(); };
    const key = (event) => {
      setCalm(false);
      if (event.key === "Escape") window.history.back();
      if (event.key === " " && !/BUTTON|INPUT|SELECT/.test(event.target.tagName)) { event.preventDefault(); toggle(); }
    };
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

  const toggle = () => {
    const player = audio.current;
    if (!player) return;
    if (player.paused) player.play().catch(() => setPlaying(false)); else player.pause();
  };
  const seek = (to) => {
    const player = audio.current;
    const next = Math.min(Math.max(to, 0), length || to);
    if (player) player.currentTime = next;
    setTime(next);
    setFollow(true);
  };
  const step = (by) => {
    const target = sentences[Math.min(Math.max(current + by, 0), sentences.length - 1)];
    if (target) seek(target[0] + prefs.offset);
  };

  useEffect(() => { if (audio.current) audio.current.playbackRate = prefs.speed; }, [prefs.speed, playing]);

  useEffect(() => {
    if (!follow) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const node = scroller.current?.querySelector('[aria-current="true"]');
    if (!node) return;
    const box = scroller.current;
    const top = node.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    // At the very start the publisher's note stays in view.
    box.scrollTo({ top: current === 0 ? 0 : top - box.clientHeight * 0.38, behavior: still ? "auto" : "smooth" });
  }, [current, follow, text, prefs.size, prefs.spacing]);

  // Reading mood: the controls step aside while the voice is reading.
  useEffect(() => {
    if (!playing || panel) { setCalm(false); return; }
    const timer = setTimeout(() => setCalm(true), 4000);
    return () => clearTimeout(timer);
  }, [playing, panel, touched, calm]);

  // Keep the screen awake while listening, where the browser allows it.
  useEffect(() => {
    if (!playing || !navigator.wakeLock) return;
    let lock, ended = false;
    const take = () => navigator.wakeLock.request("screen").then((got) => { if (ended) got.release(); else lock = got; }).catch(() => {});
    const again = () => { if (document.visibilityState === "visible") take(); };
    take();
    document.addEventListener("visibilitychange", again);
    return () => { ended = true; lock?.release(); document.removeEventListener("visibilitychange", again); };
  }, [playing]);

  useEffect(() => {
    if (!sleep || !playing) return;
    const timer = setTimeout(() => { audio.current?.pause(); setSleep(0); }, sleep * 60000);
    return () => clearTimeout(timer);
  }, [sleep, playing]);

  useEffect(() => {
    if (!navigator.mediaSession || !window.MediaMetadata) return;
    navigator.mediaSession.metadata = new window.MediaMetadata({ title: book.title, artist: book.author, album: "RumOrthodox", artwork: book.image ? [{ src: book.image }] : [] });
    const actions = { play: toggle, pause: toggle, seekbackward: () => seek(audio.current.currentTime - 15), seekforward: () => seek(audio.current.currentTime + 15) };
    for (const [name, run] of Object.entries(actions)) navigator.mediaSession.setActionHandler(name, run);
    return () => { for (const name of Object.keys(actions)) navigator.mediaSession.setActionHandler(name, null); };
  }, [book, length]);

  const onTime = () => {
    const now = audio.current.currentTime;
    setTime(now);
    save(`audio-place:${book.id}`, Math.floor(now));
  };
  const wake = () => { wasCalm.current = calm; setCalm(false); setTouched((n) => n + 1); };
  const leaveVoice = () => { if (follow) setFollow(false); };

  const palette = colours[prefs.theme] || colours.night;
  const mark = typeof prefs.colour === "string" ? prefs.colour : palette[prefs.colour] || palette[0];
  let index = -1;

  return createPortal(
    <div className={`listen listen-${prefs.theme} listen-${prefs.style}${calm ? " listen-calm" : ""}`} role="dialog" aria-modal="true" aria-label={book.title}
      style={{ "--mark": mark, "--size": `${prefs.size}px`, "--spacing": prefs.spacing }} onPointerDown={wake}>
      <audio ref={audio} src={book.audio} preload="metadata"
        onLoadedMetadata={(event) => { setDuration(event.target.duration); if (resumeAt.current < event.target.duration - 5) event.target.currentTime = resumeAt.current; event.target.playbackRate = prefs.speed; }}
        onTimeUpdate={onTime} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)}
        onEnded={() => { setPlaying(false); save(`audio-place:${book.id}`, 0); }} />
      <div className="listen-bar" dir="ltr">
        <button type="button" aria-label={w.close} onClick={() => window.history.back()}><X size={22} /></button>
        <strong dir="auto" lang={book.language}>{book.title}</strong>
        <button type="button" aria-label={w.settings} aria-expanded={panel} onClick={() => setPanel(!panel)}><Settings2 size={20} /></button>
      </div>

      <div className="listen-text" ref={scroller} tabIndex={-1} onWheel={leaveVoice} onTouchMove={leaveVoice}>
        <article dir={book.language === "ckb" ? "rtl" : "ltr"} lang={book.language}>
          <header>
            <img src="/kurdistan-cross-transparent.svg" alt="" width="56" height="56" />
            <h1>{book.title}</h1>
            <p>{book.author}</p>
            <p className="listen-note">{publisherNote[book.language] || publisherNote.ckb}</p>
          </header>
          {failed && <p role="alert" className="listen-status">{w.failed}</p>}
          {!failed && !text && <p className="listen-status">{w.loading}</p>}
          {text?.paragraphs.map((paragraph, p) => (
            <p key={p}>
              {paragraph.map(([start, , words]) => {
                const mine = ++index;
                return (
                  <React.Fragment key={start + words}>
                    <span className={mine < current ? "heard" : undefined} aria-current={mine === current ? "true" : undefined}
                      onClick={() => { if (wasCalm.current) return; seek(start + prefs.offset); if (audio.current?.paused) toggle(); }}>{words}</span>{" "}
                  </React.Fragment>
                );
              })}
            </p>
          ))}
        </article>
      </div>

      {!follow && <button type="button" className="listen-follow" onClick={() => setFollow(true)}><LocateFixed size={18} />{w.follow}</button>}

      {panel && (
        <div className="listen-panel" role="group" aria-label={w.settings}>
          <fieldset><legend>{w.colour}</legend>
            <div className="listen-swatches">
              {palette.map((colour, i) => <button key={colour} type="button" style={{ background: colour }} aria-label={`${w.colour} ${i + 1}`} aria-pressed={prefs.colour === i} onClick={() => set({ colour: i })} />)}
              <label title={w.custom}><input type="color" aria-label={w.custom} value={mark} onChange={(event) => set({ colour: event.target.value })} /></label>
            </div>
          </fieldset>
          <fieldset><legend>{w.style}</legend>
            <div className="listen-choice">{["ink", "marker"].map((id) => <button key={id} type="button" aria-pressed={prefs.style === id} onClick={() => set({ style: id })}>{w[id]}</button>)}</div>
          </fieldset>
          <fieldset><legend>{w.theme}</legend>
            <div className="listen-choice">{["night", "paper", "day"].map((id) => <button key={id} type="button" aria-pressed={prefs.theme === id} onClick={() => set({ theme: id })}>{w[id]}</button>)}</div>
          </fieldset>
          <label className="listen-range">{w.size}<input type="range" min="17" max="34" value={prefs.size} onChange={(event) => set({ size: Number(event.target.value) })} /></label>
          <label className="listen-range">{w.spacing}<input type="range" min="1.7" max="2.6" step="0.1" value={prefs.spacing} onChange={(event) => set({ spacing: Number(event.target.value) })} /></label>
          <fieldset><legend>{w.speed}</legend>
            <div className="listen-choice" dir="ltr">{speeds.map((speed) => <button key={speed} type="button" aria-pressed={prefs.speed === speed} onClick={() => set({ speed })}>{speed}×</button>)}</div>
          </fieldset>
          <fieldset><legend>{w.sleep}</legend>
            <div className="listen-choice">{[0, 10, 20, 30].map((minutes) => <button key={minutes} type="button" aria-pressed={sleep === minutes} onClick={() => setSleep(minutes)}>{minutes ? `${minutes} ${w.minutes}` : <><Moon size={14} /> {w.off}</>}</button>)}</div>
          </fieldset>
          <fieldset><legend>{w.fix}</legend>
            <div className="listen-choice">
              <button type="button" onClick={() => set({ offset: prefs.offset - 0.5 })}>{w.earlier}</button>
              <bdi>{prefs.offset.toFixed(1)}</bdi>
              <button type="button" onClick={() => set({ offset: prefs.offset + 0.5 })}>{w.later}</button>
            </div>
          </fieldset>
          <p>{w.hint}</p>
        </div>
      )}

      <div className="listen-controls" dir="ltr">
        <div className="listen-seek">
          <bdi>{clock(time)}</bdi>
          <input type="range" min="0" max={length || 1} step="1" value={Math.min(time, length || 1)} aria-label={w.position} aria-valuetext={clock(time)} onChange={(event) => seek(Number(event.target.value))} />
          <bdi>-{clock(length - time)}</bdi>
        </div>
        <div className="listen-buttons">
          <button type="button" aria-label={w.previous} onClick={() => step(-1)}><ChevronsLeft size={22} /></button>
          <button type="button" aria-label={w.back} onClick={() => seek(time - 15)}><RotateCcw size={22} /></button>
          <button type="button" className="listen-play" aria-label={playing ? w.pause : w.play} onClick={toggle}>{playing ? <Pause size={28} /> : <Play size={28} />}</button>
          <button type="button" aria-label={w.forward} onClick={() => seek(time + 15)}><RotateCw size={22} /></button>
          <button type="button" aria-label={w.next} onClick={() => step(1)}><ChevronsRight size={22} /></button>
        </div>
      </div>
      <WelcomeBack language={language} listening returning={!!text && resumeAt.current > 10}
        onResume={() => { setFollow(true); if (audio.current?.paused) toggle(); }} onStart={() => seek(0)} />
    </div>,
    document.body,
  );
}
