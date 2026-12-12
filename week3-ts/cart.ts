interface Product {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

interface CartItem {
  readonly product: Product;
  readonly quantity: number;
}

const products: Product[] = [
  { id: 'p1', name: 'Ao thun', price: 150_000, stock: 10 },
  { id: 'p2', name: 'Balo', price: 350_000, stock: 5 },
  { id: 'p3', name: 'Giay', price: 800_000, stock: 0 },
];

function findProductById(list: readonly Product[], id: string): Product | undefined {
  return list.find((p) => p.id === id);
}

function addToCart(cart: readonly CartItem[], product: Product, quantity = 1): CartItem[] {
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    throw new RangeError('Quantity must be a positive integer.');
  }
  const existing = cart.find((item) => item.product.id === product.id);
  const nextQty = (existing ? existing.quantity : 0) + quantity;
  if (nextQty > product.stock) {
    throw new RangeError(`Insufficient stock for ${product.id}.`);
  }
  if (existing) {
    return cart.map((item) =>
      item.product.id === product.id ? { ...item, quantity: nextQty } : item,
    );
  }
  return [...cart, { product, quantity }];
}

function calculateCartTotal(cart: readonly CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

console.log(findProductById(products, 'p2')?.name);

let cart: CartItem[] = [];
cart = addToCart(cart, products[0], 1);
cart = addToCart(cart, products[0], 1);
cart = addToCart(cart, products[1], 1);
console.log(calculateCartTotal(cart));
