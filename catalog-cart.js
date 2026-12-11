const assert = require('node:assert/strict');

const products = [
  { id: 'p1', name: 'Ao thun', price: 150000, stock: 10 },
  { id: 'p2', name: 'Balo', price: 350000, stock: 5 },
  { id: 'p3', name: 'Giay', price: 800000, stock: 0 },
];

const findProductById = (list, id) => list.find(p => p.id === id);
const getAvailableProducts = list => list.filter(p => p.stock > 0);

const filterByMaxPrice = (list, maxPrice) => {
  if (!Number.isFinite(maxPrice) || maxPrice < 0) {
    throw new RangeError('maxPrice must be non-negative.');
  }
  return list.filter(p => p.price <= maxPrice);
};

const sortByPrice = list => [...list].sort((a, b) => a.price - b.price);

const addToCart = (cart, product, quantity = 1) => {
  if (!product || !product.id) {
    throw new TypeError('Valid product is required.');
  }
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    throw new RangeError('Quantity must be a positive integer.');
  }
  const existing = cart.find(item => item.product.id === product.id);
  const nextQty = (existing ? existing.quantity : 0) + quantity;
  if (nextQty > product.stock) {
    throw new RangeError(`Insufficient stock for ${product.id}.`);
  }
  if (existing) {
    return cart.map(item =>
      item.product.id === product.id ? { ...item, quantity: nextQty } : item,
    );
  }
  return [...cart, { product, quantity }];
};

const removeFromCart = (cart, productId) =>
  cart.filter(item => item.product.id !== productId);

const calculateCartTotal = cart =>
  cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

assert.equal(findProductById(products, 'p2')?.name, 'Balo');
assert.equal(findProductById(products, 'none'), undefined);
assert.equal(getAvailableProducts(products).length, 2);
assert.deepEqual(filterByMaxPrice(products, 200000).map(p => p.id), ['p1']);

let cart = [];
cart = addToCart(cart, products[0], 1);
cart = addToCart(cart, products[0], 1);
cart = addToCart(cart, products[1], 1);
assert.equal(cart.length, 2);
assert.equal(calculateCartTotal(cart), 650000);
assert.throws(() => addToCart(cart, products[2], 1), RangeError);
assert.equal(calculateCartTotal(removeFromCart(cart, 'p1')), 350000);
assert.equal(calculateCartTotal([]), 0);

console.log('catalog-cart.js: all checks passed');
