import { OrderRepositoryImpl } from '../../../data/repositories/OrderRepository';

const repository = new OrderRepositoryImpl();

export const GetOrdersUseCase = async () => {
  return await repository.getOrders();
};
