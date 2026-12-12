import type { Product } from './types';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  const soldOut = product.stock === 0;
  return (
    <article>
      <h3>{product.name}</h3>
      <p>Gia: {product.price.toLocaleString('vi-VN')} d</p>
      <p>Ton kho: {product.stock}</p>
      <button disabled={soldOut} onClick={() => onAdd(product)}>
        {soldOut ? 'Het hang' : 'Them vao gio'}
      </button>
    </article>
  );
}
