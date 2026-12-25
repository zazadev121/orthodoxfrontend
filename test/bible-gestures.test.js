import test from "node:test";
import assert from "node:assert/strict";
import { swipeDirection } from "../src/bible-gestures.js";

test("swipes turn chapters in the direction of the script", () => {
  assert.equal(swipeDirection(-120, 10, 200), "next");
  assert.equal(swipeDirection(120, 10, 200), "previous");
  assert.equal(swipeDirection(120, 10, 200, true), "next");
  assert.equal(swipeDirection(-120, 10, 200, true), "previous");
});
test("scrolling, short moves and slow drags do nothing", () => {
  assert.equal(swipeDirection(-90, 200, 200), null);
  assert.equal(swipeDirection(-40, 0, 200), null);
  assert.equal(swipeDirection(-200, 0, 900), null);
});
