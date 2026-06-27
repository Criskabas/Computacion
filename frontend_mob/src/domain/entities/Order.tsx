export interface OrderDetail {
  id_product: number;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface Order {
  id_user: number;
  subtotal: number;
  iva: number;
  total: number;
  products: OrderDetail[];
}

export interface OrderSummary {
  id: number;
  code: string;
  id_user: number;
  client: string;
  subtotal: number;
  iva: number;
  total: number;
  created_at: string;
}
