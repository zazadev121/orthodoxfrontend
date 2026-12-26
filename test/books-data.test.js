import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { topics } from "../src/book-topics.js";
import { books, coverTones, shelves } from "../src/books-data.js";

test("every book on the shelf has a title, a cover colour and its PDF", () => {
  assert.equal(new Set(books.map((book) => book.id)).size, books.length);
  for (const book of books) {
    assert.ok(book.title);
    assert.ok(shelves.includes(book.language), book.id);
    if (book.image) assert.ok(existsSync(new URL(`../public${book.image}`, import.meta.url)), book.image);
    assert.ok(book.topics.length && book.topics.every((id) => topics.some((topic) => topic.id === id)), book.id);
    assert.ok(coverTones.includes(book.cover), book.id);
    assert.match(book.file, /^\/books\/[\w-]+\.pdf$/);
    assert.ok(existsSync(new URL(`../public${book.file}`, import.meta.url)), book.file);
  }
});

test("every book has a picture for each page, so Read works on any phone", () => {
  for (const book of books) {
    assert.ok(book.pages > 0 && book.pageSize.length === 2, book.id);
    for (let page = 1; page <= book.pages; page += 1) {
      assert.ok(existsSync(new URL(`../public/books/pages/${book.id}/${page}.webp`, import.meta.url)), `${book.id} ${page}`);
    }
  }
});
