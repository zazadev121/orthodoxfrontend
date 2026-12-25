import { flushSync } from "react-dom";

const saintId = route => route.startsWith("saint?") ? new URLSearchParams(route.split("?")[1]).get("id") : null;

// Cross-fades between pages. Switching a saint's tabs keeps your place.
export function changePage(previous, next, update) {
  const sameSaint = saintId(next) && saintId(next) === saintId(previous);
  const run = () => {
    flushSync(update);
    if (!sameSaint) return window.scrollTo(0, 0);
    const tabs = document.querySelector(".profile-tabs");
    if (tabs && tabs.getBoundingClientRect().top < 0) tabs.scrollIntoView();
  };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || still) return run();
  document.startViewTransition(run);
}
