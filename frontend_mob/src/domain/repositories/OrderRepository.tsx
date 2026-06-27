import { ResponseApiDelivery } from '../../data/sources/remote/models/ResponseApiDelivery';
import { Order, OrderSummary } from '../entities/Order';

export interface OrderRepository {
  create(order: Order): Promise<ResponseApiDelivery>;
  getOrders(): Promise<OrderSummary[]>;
}
