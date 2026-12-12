import type { Product } from './types';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  const soldOut = product.stock === 0;
  const formattedPrice = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: product.currency,
  }).format(product.price);

  return (
    <article>
      {product.thumbnail ? <img src={product.thumbnail} alt={product.name} /> : null}
      <h3>{product.name}</h3>
      <p>Gia: {formattedPrice}</p>
      <p>Ton kho: {product.stock}</p>
      <button disabled={soldOut} onClick={() => onAdd(product)}>
        {soldOut ? 'Het hang' : 'Them vao gio'}
      </button>
    </article>
  );
}
