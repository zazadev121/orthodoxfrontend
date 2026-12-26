import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { books, coverTones } from "../src/books-data.js";

test("every book on the shelf has a title, a cover colour and its PDF", () => {
  assert.equal(new Set(books.map((book) => book.id)).size, books.length);
  for (const book of books) {
    assert.ok(book.title);
    assert.ok(coverTones.includes(book.cover), book.id);
    assert.match(book.file, /^\/books\/[\w-]+\.pdf$/);
    assert.ok(existsSync(new URL(`../public${book.file}`, import.meta.url)), book.file);
  }
});
