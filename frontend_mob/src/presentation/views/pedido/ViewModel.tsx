import { useEffect, useState } from 'react';
import { Product } from '../../../domain/entities/Product';
import { Order } from '../../../domain/entities/Order';
import { GetProductsUseCase } from '../../../domain/useCases/product/GetProducts';
import { CreateOrderUseCase } from '../../../domain/useCases/orders/CreateOrder';
import { useUserLocal } from '../../hooks/useUserLocal';

export interface ProductCart extends Product {
  quantity: number;
}

const PedidoViewModel = () => {
  const { user } = useUserLocal();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<ProductCart[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    setLoading(true);
    const response = await GetProductsUseCase();
    const productList = response.map((product: Product) => ({
      ...product,
      quantity: 0
    }));
    setProducts(productList);
    setLoading(false);
  };

  const agregarProducto = (id: number) => {
    const product = products.find((item) => item.id === id);

    if (product && product.quantity >= product.stock) {
      setErrorMessage('No hay stock disponible para agregar mas unidades');
      return;
    }

    setProducts(products.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: item.quantity + 1
        };
      }

      return item;
    }));
  };

  const quitarProducto = (id: number) => {
    setProducts(products.map((item) => {
      if (item.id === id && item.quantity > 0) {
        return {
          ...item,
          quantity: item.quantity - 1
        };
      }

      return item;
    }));
  };

  const subtotal = products.reduce((acc, product) => {
    return acc + product.price * product.quantity;
  }, 0);

  const iva = subtotal * 0.19;
  const total = subtotal + iva;

  const limpiarCarrito = () => {
    setProducts(products.map((product) => ({
      ...product,
      quantity: 0
    })));
  };

  const guardarPedido = async () => {
    setErrorMessage('');
    setSuccessMessage('');

    if (!user?.id) {
      setErrorMessage('No existe usuario logueado');
      return;
    }

    const details = products
      .filter((product) => product.quantity > 0)
      .map((product) => ({
        id_product: product.id,
        quantity: product.quantity,
        price: product.price,
        subtotal: product.price * product.quantity
      }));

    if (details.length === 0) {
      setErrorMessage('Seleccione al menos un producto');
      return;
    }

    const order: Order = {
      id_user: Number(user.id),
      subtotal,
      iva,
      total,
      products: details
    };

    setLoading(true);
    const response = await CreateOrderUseCase(order);
    setLoading(false);

    if (!response.success) {
      setErrorMessage(response.message || 'Error al crear pedido');
      return;
    }

    setSuccessMessage('Pedido creado correctamente');
    limpiarCarrito();
    await getProducts();
  };

  return {
    products,
    loading,
    errorMessage,
    successMessage,
    subtotal,
    iva,
    total,
    agregarProducto,
    quitarProducto,
    guardarPedido,
    getProducts
  };
};

export default PedidoViewModel;
