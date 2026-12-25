import test from "node:test";
import assert from "node:assert/strict";
import { pascha, dayInfo, upcomingFeasts } from "../src/church-calendar.js";
const at = s => Date.parse(s + "T00:00:00Z");

test("Orthodox Pascha dates", () => {
  for (const d of ["2024-05-05", "2025-04-20", "2026-04-12", "2027-05-02", "2028-04-16"])
    assert.equal(pascha(Number(d.slice(0, 4))), at(d));
});
test("Nativity is a fast-free feast, even on a Friday", () => {
  const info = dayInfo(at("2026-12-25"));
  assert.deepEqual(info.feasts, ["Nativity of Christ"]);
  assert.equal(info.fast, "free");
});
test("fasting seasons", () => {
  assert.equal(dayInfo(at("2026-12-24")).fast, "nativity");
  assert.equal(dayInfo(at("2026-02-23")).fast, "lent");
  assert.equal(dayInfo(at("2026-08-05")).fast, "dormition");
  assert.equal(dayInfo(at("2026-04-15")).fast, "free");
});
test("upcoming feasts cross the new year in every language", () => {
  for (const language of ["en", "ckb", "ka", "ru"]) {
    const list = upcomingFeasts(at("2026-12-27"), language, 2);
    assert.equal(list[0].time, at("2027-01-01"));
    assert.ok(list.every(x => x.feasts[0]));
  }
});
