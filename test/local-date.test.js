import test from "node:test";
import assert from "node:assert/strict";
import { formatDay } from "../src/local-date.js";

const day = Date.UTC(2026, 11, 26);
test("dates are written in the reader's language", () => {
  assert.equal(formatDay(day, "ka", { weekday: "long", day: "numeric", month: "long" }), "შაბათი, 26 დეკემბერი");
  assert.equal(formatDay(day, "ckb", { day: "numeric", month: "long", year: "numeric" }), "26ی کانوونی یەکەم 2026");
  assert.equal(formatDay(day, "en", { day: "numeric", month: "long" }), "26 December");
});
