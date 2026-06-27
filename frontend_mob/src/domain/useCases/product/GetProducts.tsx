import { ProductRepositoryImpl } from '../../../data/repositories/ProductRepository';

const repository = new ProductRepositoryImpl();

export const GetProductsUseCase = async () => {
  return await repository.getProducts();
};
