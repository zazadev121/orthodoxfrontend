import test from "node:test";
import assert from "node:assert/strict";
import { feastDate, nextCommemoration, sortSaints, readingParagraphs } from "../src/saints-model.js";

test("reads fixed feast dates and ignores movable ones", () => {
  assert.deepEqual(feastDate("13 November"), { month: 11, day: 13 });
  assert.deepEqual(feastDate("May 2; also 18 January"), { month: 5, day: 2 });
  assert.equal(feastDate("Sunday after Pascha"), null);
});
test("old calendar commemorations fall 13 days later", () => {
  const info = nextCommemoration("13 November", new Date(2026, 10, 20));
  assert.equal(new Date(info.time).toISOString().slice(0, 10), "2026-11-26");
  assert.equal(info.days, 6);
});
test("sorts by the next feast, undated last", () => {
  const rows = [{ n: "c", feast_en: "movable" }, { n: "b", feast_en: "1 January" }, { n: "a", feast_en: "17 January" }];
  assert.deepEqual(sortSaints(rows, "feast", r => r.n, new Date(2026, 11, 25)).map(r => r.n), ["b", "a", "c"]);
});
test("long paragraphs are split without losing or changing words", () => {
  const text = "He was born c. 347 in Antioch. ".repeat(60).trim();
  const parts = readingParagraphs(text);
  assert.ok(parts.length > 1);
  assert.equal(parts.join(" "), text);
});
