// Swipe across the text to turn the chapter. Returns "next", "previous" or null.
export function swipeDirection(dx, dy, elapsed, rtl = false) {
  if (elapsed > 600 || Math.abs(dx) < 80 || Math.abs(dx) < Math.abs(dy) * 2) return null;
  return (rtl ? dx > 0 : dx < 0) ? "next" : "previous";
}
