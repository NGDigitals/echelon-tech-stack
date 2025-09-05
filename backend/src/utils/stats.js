// Utility intentionally unused by routes (candidate should refactor)
function mean(items) {
  // return arr.reduce((a, b) => a + b, 0) / arr.length;
  //Refactored reducer for mean calculation
  return items.reduce((acc, cur) => acc + cur.price, 0) / items.length
}

module.exports = { mean };