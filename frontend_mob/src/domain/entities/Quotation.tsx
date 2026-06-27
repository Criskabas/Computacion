export interface Quotation {
  id?: number;
  client: string;
  total: number;
  expiration_date: string;
  created_at?: string;
}
