import { useEffect, useMemo, useState } from 'react';
import { fetchProducts } from './api';
import ProductCard from './ProductCard';
import type { CartItem, Product } from './types';

function addToCart(cart: CartItem[], product: Product): CartItem[] {
  const existing = cart.find((item) => item.product.id === product.id);
  if (!existing) {
    return [...cart, { product, quantity: 1 }];
  }
  if (existing.quantity >= product.stock) {
    return cart;
  }
  return cart.map((item) =>
    item.product.id === product.id
      ? { ...item, quantity: item.quantity + 1 }
      : item,
  );
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        const data = await fetchProducts(controller.signal);
        if (!controller.signal.aborted) {
          setProducts(data);
          setIsLoading(false);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Unknown error');
          setIsLoading(false);
        }
      }
    })();

    return () => controller.abort();
  }, [reloadKey]);

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [products, query]);

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const formattedTotal = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'USD',
  }).format(total);

  function handleRetry() {
    setIsLoading(true);
    setError(null);
    setReloadKey((key) => key + 1);
  }

  return (
    <main>
      <h1>ShopAI - Danh sach san pham</h1>
      <label>
        Tim san pham
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nhap ten san pham"
        />
      </label>
      {isLoading ? (
        <p>Dang tai san pham...</p>
      ) : error ? (
        <div>
          <p role="alert">Loi: {error}</p>
          <button onClick={handleRetry}>Thu lai</button>
        </div>
      ) : (
        <>
          <section>
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={(item) => setCart((prev) => addToCart(prev, item))}
              />
            ))}
          </section>
          {visibleProducts.length === 0 ? <p>Khong tim thay san pham.</p> : null}
        </>
      )}
      <h2>Tong tien: {formattedTotal}</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.product.id}>
            {item.product.name} x {item.quantity}
          </li>
        ))}
      </ul>
    </main>
  );
}
