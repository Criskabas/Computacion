import { Product } from '../entities/Product';
import { ResponseApiDelivery } from '../../data/sources/remote/models/ResponseApiDelivery';

export interface ProductRepository {
  getProducts(): Promise<Product[]>;
  create(product: Product): Promise<ResponseApiDelivery>;
  update(id: number, product: Product): Promise<ResponseApiDelivery>;
  delete(id: number): Promise<ResponseApiDelivery>;
}
