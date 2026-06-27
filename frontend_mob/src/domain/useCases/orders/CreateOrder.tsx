import { OrderRepositoryImpl } from '../../../data/repositories/OrderRepository';
import { Order } from '../../entities/Order';

const repository = new OrderRepositoryImpl();

export const CreateOrderUseCase = async (order: Order) => {
  return await repository.create(order);
};
