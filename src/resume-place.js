// Where the reader was when the site was last left. A reader sets it while open and clears it when
// the person closes it themselves, so only an interrupted reading is reopened.
const KEY = "resume-place-v1";
export const AWAY_LONG_ENOUGH = 5 * 60 * 1000;

export function readPlace() {
  try { const place = JSON.parse(localStorage.getItem(KEY)); return ["bible", "book", "audio"].includes(place?.type) ? place : null; } catch { return null; }
}
export function keepPlace(place) {
  try { localStorage.setItem(KEY, JSON.stringify(place)); } catch { /* storage may be blocked */ }
}
export function forgetPlace(type) {
  try { if (readPlace()?.type === type) localStorage.removeItem(KEY); } catch { /* storage may be blocked */ }
}
// Opening the site at its front door goes straight back to the interrupted reading.
export function resumeOnOpen(location, history, bibleHref) {
  if (location.pathname !== "/" || (location.hash && location.hash !== "#home")) return;
  const place = readPlace();
  if (!place) return;
  const hash = place.type === "bible" ? (place.reading ? bibleHref(place.reading) : "") : "#books";
  if (hash) history.replaceState(history.state, "", "/" + location.search + hash);
}
