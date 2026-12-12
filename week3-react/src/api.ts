import type { DummyProductsResponse, Product } from './types';

export async function fetchProducts(signal: AbortSignal): Promise<Product[]> {
  const res = await fetch('https://dummyjson.com/products?limit=12', { signal });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const data = (await res.json()) as DummyProductsResponse;
  if (!Array.isArray(data.products)) {
    throw new TypeError('Invalid payload: products is not an array');
  }
  return data.products.map((p) => ({
    id: String(p.id),
    name: p.title,
    price: p.price,
    stock: p.stock,
    currency: 'USD',
    thumbnail: p.thumbnail,
  }));
}
