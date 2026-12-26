const assert = require("node:assert/strict");
const test = require("node:test");

const { lookAndSayLength, nextSequence } = require("./day10");

test("produces the example sequence steps", () => {
  let sequence = "1";
  for (const expected of ["11", "21", "1211", "111221", "312211"]) {
    sequence = nextSequence(sequence);
    assert.equal(sequence, expected);
  }
});

test("returns the length after the requested number of rounds", () => {
  assert.equal(lookAndSayLength("1", 5), 6);
});
