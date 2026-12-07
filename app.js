function addNumbers(a, b) {
  return a + b;
}

function subtractNumbers(a, b) {
  return a - b;
}

function multiplyNumbers(a, b) {
  return a * b;
}

if (require.main === module) {
  console.log("Calculator application version 2 started");
  console.log("2 + 3 =", addNumbers(2, 3));
  console.log("10 - 4 =", subtractNumbers(10, 4));
  console.log("3 * 4 =", multiplyNumbers(3, 4));
}

module.exports = {
  addNumbers,
  subtractNumbers,
  multiplyNumbers
};