export interface Product {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

export interface CartItem {
  readonly product: Product;
  readonly quantity: number;
}
