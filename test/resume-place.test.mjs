import { test } from "node:test";
import assert from "node:assert/strict";
import { resumeOnOpen } from "../src/resume-place.js";

function open(referrer, hash = "") {
  const store = { "resume-place-v1": JSON.stringify({ type: "book" }) };
  globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: (k) => { delete store[k]; } };
  let went = null;
  resumeOnOpen({ pathname: "/", hash, search: "", origin: "https://site.test" }, { replaceState: (s, t, url) => { went = url; } }, () => "", referrer);
  return went;
}

test("a fresh visit returns to the interrupted reading", () => assert.equal(open(""), "/#books"));
test("the home button inside the site opens home", () => assert.equal(open("https://site.test/?x=1"), null));
test("an explicit home address opens home", () => assert.equal(open("", "#home"), null));
