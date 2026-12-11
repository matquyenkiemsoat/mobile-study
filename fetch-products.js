const assert = require('node:assert/strict');

async function fetchCatalog(limit = 5) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch(`https://dummyjson.com/products?limit=${limit}`, {
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const data = await res.json();
    if (!Array.isArray(data.products)) {
      throw new TypeError('Invalid payload: products is not an array');
    }
    return data.products.map(({ id, title, price, stock }) => ({
      id: String(id),
      name: title,
      price,
      stock,
    }));
  } finally {
    clearTimeout(timer);
  }
}

async function fetchCatalogAndDetail() {
  const products = await fetchCatalog(3);
  const first = products[0];
  const detailRes = await fetch(`https://dummyjson.com/products/${first.id}`);
  if (!detailRes.ok) {
    throw new Error(`HTTP ${detailRes.status}`);
  }
  const detail = await detailRes.json();
  return { products, detailTitle: detail.title };
}

(async () => {
  try {
    const { products, detailTitle } = await fetchCatalogAndDetail();
    assert.equal(products.length, 3);
    console.log(`Loaded ${products.length} products`);
    console.table(products);
    console.log(`First product detail: ${detailTitle}`);
  } catch (err) {
    console.error('Failed to load catalog:', err.message);
    process.exitCode = 1;
  }
})();
