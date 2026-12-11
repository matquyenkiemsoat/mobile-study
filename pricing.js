const assert = require('node:assert/strict');

function calculateSubtotal(price, quantity) {
  if (!Number.isSafeInteger(price) || price < 0) {
    throw new RangeError('Price must be a non-negative safe integer.');
  }
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    throw new RangeError('Quantity must be a positive safe integer.');
  }
  const subtotal = price * quantity;
  if (!Number.isSafeInteger(subtotal)) {
    throw new RangeError('Subtotal exceeds safe integer range.');
  }
  return subtotal;
}

assert.equal(calculateSubtotal(150000, 2), 300000);
assert.equal(calculateSubtotal(0, 1), 0);
assert.throws(() => calculateSubtotal(-1, 2), RangeError);
assert.throws(() => calculateSubtotal(150000, 0), RangeError);
assert.throws(() => calculateSubtotal(150000, 1.5), RangeError);

console.log('pricing.js: all checks passed');
