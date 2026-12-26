const assert = require("node:assert/strict");
const test = require("node:test");

const { lowestHouse } = require("./day20");

test("finds the example houses", () => {
  assert.equal(lowestHouse(150, 10), 8);
  assert.equal(lowestHouse(100, 11, 50), 6);
});

test("finds both puzzle answers", () => {
  assert.equal(lowestHouse(34000000, 10), 786240);
  assert.equal(lowestHouse(34000000, 11, 50), 831600);
});
