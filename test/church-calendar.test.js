import test from "node:test";
import assert from "node:assert/strict";
import { pascha, dayInfo, upcomingFeasts } from "../src/church-calendar.js";
const at = s => Date.parse(s + "T00:00:00Z");

test("Orthodox Pascha dates", () => {
  for (const d of ["2024-05-05", "2025-04-20", "2026-04-12", "2027-05-02", "2028-04-16"])
    assert.equal(pascha(Number(d.slice(0, 4))), at(d));
});
test("old calendar: Nativity is January 7 and December 25 is still the fast", () => {
  assert.deepEqual(dayInfo(at("2027-01-07")).feasts, ["Nativity of Christ"]);
  assert.equal(dayInfo(at("2027-01-07")).fast, "free");
  assert.deepEqual(dayInfo(at("2026-12-25")).feasts, []);
  assert.equal(dayInfo(at("2026-12-25")).fast, "nativity");
});
test("fasting seasons", () => {
  assert.equal(dayInfo(at("2027-01-06")).fast, "nativity");
  assert.equal(dayInfo(at("2026-02-23")).fast, "lent");
  assert.equal(dayInfo(at("2026-08-18")).fast, "dormition");
  assert.equal(dayInfo(at("2026-04-15")).fast, "free");
});
test("upcoming feasts in every language", () => {
  for (const language of ["en", "ckb", "ka", "ru"]) {
    const list = upcomingFeasts(at("2026-12-27"), language, 2);
    assert.equal(list[0].time, at("2027-01-07"));
    assert.ok(list.every(x => x.feasts[0]));
  }
});
