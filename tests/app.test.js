const test = require("node:test");
const assert = require("node:assert/strict");

const {
  addNumbers,
  subtractNumbers,
  multiplyNumbers
} = require("../app");

test("Addition returns the correct result", () => {
  assert.equal(addNumbers(2, 3), 6);
});

test("Subtraction returns the correct result", () => {
  assert.equal(subtractNumbers(10, 4), 6);
});

test("Multiplication returns the correct result", () => {
  assert.equal(multiplyNumbers(3, 4), 12);
});

test("Addition works with negative numbers", () => {
  assert.equal(addNumbers(-2, -3), -5);
});

test("Multiplication by zero returns zero", () => {
  assert.equal(multiplyNumbers(8, 0), 0);
});