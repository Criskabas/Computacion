import { AxiosError } from 'axios';
import { Product } from '../../domain/entities/Product';
import { ProductRepository } from '../../domain/repositories/ProductRepository';
import { ApiDelivery } from '../sources/remote/api/ApiDelivery';
import { ResponseApiDelivery } from '../sources/remote/models/ResponseApiDelivery';

export class ProductRepositoryImpl implements ProductRepository {
  async getProducts(): Promise<Product[]> {
    try {
      const response = await ApiDelivery.get<ResponseApiDelivery>('/products');
      return Promise.resolve(response.data.data || []);
    }
    catch (error) {
      const e = error as AxiosError;
      console.log('Error Productos: ' + JSON.stringify(e.response?.data));
      return Promise.resolve([]);
    }
  }

  async create(product: Product): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.post<ResponseApiDelivery>('/products/create', product);
      return Promise.resolve(response.data);
    }
    catch (error) {
      const e = error as AxiosError;
      console.log('Error Crear Producto: ' + JSON.stringify(e.response?.data));
      return Promise.resolve({
        success: false,
        message: 'Error al crear producto'
      });
    }
  }

  async update(id: number, product: Product): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.put<ResponseApiDelivery>(`/products/update/${id}`, product);
      return Promise.resolve(response.data);
    }
    catch (error) {
      const e = error as AxiosError;
      console.log('Error Actualizar Producto: ' + JSON.stringify(e.response?.data));
      return Promise.resolve({
        success: false,
        message: 'Error al actualizar producto'
      });
    }
  }

  async delete(id: number): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.delete<ResponseApiDelivery>(`/products/delete/${id}`);
      return Promise.resolve(response.data);
    }
    catch (error) {
      const e = error as AxiosError;
      console.log('Error Eliminar Producto: ' + JSON.stringify(e.response?.data));
      return Promise.resolve({
        success: false,
        message: 'Error al eliminar producto'
      });
    }
  }
}
