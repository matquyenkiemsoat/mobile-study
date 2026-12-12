import { useState } from 'react';
import ProductCard from './ProductCard';
import type { CartItem, Product } from './types';

const products: Product[] = [
  { id: 'p1', name: 'Ao thun', price: 150_000, stock: 10 },
  { id: 'p2', name: 'Balo', price: 350_000, stock: 5 },
  { id: 'p3', name: 'Giay', price: 800_000, stock: 0 },
];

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
  const [cart, setCart] = useState<CartItem[]>([]);
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return (
    <main>
      <h1>ShopAI - Danh sach san pham</h1>
      <section>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={(item) => setCart((prev) => addToCart(prev, item))}
          />
        ))}
      </section>
      <h2>Tong tien: {total.toLocaleString('vi-VN')} d</h2>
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
