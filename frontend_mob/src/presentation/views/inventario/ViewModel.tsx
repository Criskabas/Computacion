import { useEffect, useState } from 'react';
import { Product } from '../../../domain/entities/Product';
import { GetProductsUseCase } from '../../../domain/useCases/product/GetProducts';

const InventarioViewModel = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    setLoading(true);
    setErrorMessage('');

    const response = await GetProductsUseCase();
    setProducts(response);

    if (response.length === 0) {
      setErrorMessage('No se encontraron productos');
    }

    setLoading(false);
  };

  return {
    products,
    loading,
    errorMessage,
    getProducts
  };
};

export default InventarioViewModel;
