import { useEffect, useState } from 'react';
import { OrderSummary } from '../../../domain/entities/Order';
import { GetOrdersUseCase } from '../../../domain/useCases/orders/GetOrders';

const FacturasViewModel = () => {
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    getOrders();
  }, []);

  const getOrders = async () => {
    setLoading(true);
    setErrorMessage('');

    const response = await GetOrdersUseCase();
    setOrders(response);

    if (response.length === 0) {
      setErrorMessage('No se encontraron pedidos');
    }

    setLoading(false);
  };

  return {
    orders,
    loading,
    errorMessage,
    getOrders
  };
};

export default FacturasViewModel;
