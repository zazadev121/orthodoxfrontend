// The church's preferred Sorani terms, applied over the catalogue text for the councils.
const terms = [["ڕۆحی پیرۆز", "ڕەوانی پیرۆز"], ["هاوجەوهەر", "هاوکڕۆک"]];
export function councilTerms(item) {
  if (!item || item.category !== "council") return item;
  const out = { ...item };
  for (const [key, value] of Object.entries(out))
    if (key.endsWith("_ckb") && typeof value === "string")
      out[key] = terms.reduce((s, [from, to]) => s.replaceAll(from, to), value);
  return out;
}
