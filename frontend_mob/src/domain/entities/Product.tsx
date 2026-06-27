export interface Product {
  id: number;
  name: string;
  description?: string | null;
  price: number;
  stock: number;
  image?: string | null;
  status?: boolean | number;
  created_at?: string;
}
