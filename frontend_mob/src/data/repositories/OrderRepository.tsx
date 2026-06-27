import { AxiosError } from 'axios';
import { Order, OrderSummary } from '../../domain/entities/Order';
import { OrderRepository } from '../../domain/repositories/OrderRepository';
import { ApiDelivery } from '../sources/remote/api/ApiDelivery';
import { ResponseApiDelivery } from '../sources/remote/models/ResponseApiDelivery';

export class OrderRepositoryImpl implements OrderRepository {
  async create(order: Order): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.post<ResponseApiDelivery>('/orders/create', order);
      return Promise.resolve(response.data);
    }
    catch (error) {
      const e = error as AxiosError<ResponseApiDelivery>;
      console.log('Error Crear Pedido: ' + JSON.stringify(e.response?.data));
      return Promise.resolve(e.response?.data || {
        success: false,
        message: 'Error al crear pedido'
      });
    }
  }

  async getOrders(): Promise<OrderSummary[]> {
    try {
      const response = await ApiDelivery.get<ResponseApiDelivery>('/orders');
      return Promise.resolve(response.data.data || []);
    }
    catch (error) {
      const e = error as AxiosError;
      console.log('Error Pedidos: ' + JSON.stringify(e.response?.data));
      return Promise.resolve([]);
    }
  }
}
