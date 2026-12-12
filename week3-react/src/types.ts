export interface Product {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
  readonly currency: 'VND' | 'USD';
  readonly thumbnail?: string;
}

export interface CartItem {
  readonly product: Product;
  readonly quantity: number;
}

export interface DummyProduct {
  readonly id: number;
  readonly title: string;
  readonly price: number;
  readonly stock: number;
  readonly thumbnail: string;
}

export interface DummyProductsResponse {
  readonly products: DummyProduct[];
  readonly total: number;
  readonly skip: number;
  readonly limit: number;
}
