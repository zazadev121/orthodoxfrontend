import { test } from "node:test";
import assert from "node:assert/strict";
import { johnCommentaries } from "../src/john-commentaries.js";
import { soraniQuotes, soraniQuoteDrafts } from "../src/john-commentaries-ckb.js";

test("every imported John excerpt has Sorani text and a source", () => {
  const verses = Object.entries(johnCommentaries);
  assert.ok(verses.length >= 150);
  const keys = new Set();
  for (const [verse, excerpts] of verses) {
    for (const [author, english, reference, url] of excerpts) {
      const key = `${verse}:${author}`;
      assert.ok(!keys.has(key), key);
      keys.add(key);
      assert.ok(english.trim() && reference.trim(), key);
      assert.equal(new URL(url).protocol, "https:");
      assert.match(soraniQuotes[key], /\p{Script=Arabic}/u, key);
    }
  }
  assert.deepEqual(new Set(Object.keys(soraniQuotes)), keys);
  assert.ok(!Object.hasOwn(soraniQuoteDrafts, "1:3:gregory"));
  assert.match(soraniQuotes["1:3:gregory"], /باوک و هەرچی دروست نەکراوە/);
});
