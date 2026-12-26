import test from "node:test";
import assert from "node:assert/strict";
import { adminWord, translated } from "../src/localize.js";
import { dayInfo } from "../src/church-calendar.js";

test("newer Kurmanji wins over old admin text", () => {
  const ours = translated("Lives of the Saints", "kmr");
  assert.equal(adminWord("kmr", "Lives of the Saints", ours), undefined);
  assert.equal(adminWord("kmr", "Nivîsa nû", "Untranslated sample text"), "Nivîsa nû");
  assert.equal(adminWord("kmr", " ", "Untranslated sample text"), undefined);
  assert.equal(adminWord("en", "Admin English", "Repo English"), "Admin English");
});

test("the church calendar has Kurmanji", () => {
  assert.equal(dayInfo(Date.UTC(2026, 11, 26), "kmr").fastLabel, "Rojîya Welidînê");
});
