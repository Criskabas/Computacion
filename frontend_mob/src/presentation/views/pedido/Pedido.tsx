import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View
} from 'react-native';
import PedidoViewModel, { ProductCart } from './ViewModel';

export const PedidoScreen = () => {
  const {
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
  } = PedidoViewModel();

  useEffect(() => {
    if (errorMessage !== '') {
      ToastAndroid.show(errorMessage, ToastAndroid.LONG);
    }
  }, [errorMessage]);

  useEffect(() => {
    if (successMessage !== '') {
      ToastAndroid.show(successMessage, ToastAndroid.LONG);
    }
  }, [successMessage]);

  const renderItem = ({ item }: { item: ProductCart }) => (
    <View style={styles.card}>
      <View style={styles.productHeader}>
        <View style={styles.productInfo}>
          <Text style={styles.nombre}>{item.name}</Text>
          <Text style={styles.stock}>Stock: {item.stock}</Text>
        </View>
        <Text style={styles.precio}>$ {item.price.toFixed(0)}</Text>
      </View>

      <View style={styles.botones}>
        <TouchableOpacity
          style={styles.botonCantidad}
          onPress={() => quitarProducto(item.id)}
        >
          <Text style={styles.botonCantidadTexto}>-</Text>
        </TouchableOpacity>

        <Text style={styles.cantidad}>{item.quantity}</Text>

        <TouchableOpacity
          style={[
            styles.botonCantidad,
            item.quantity >= item.stock && styles.botonDisabled
          ]}
          onPress={() => agregarProducto(item.id)}
          disabled={item.quantity >= item.stock}
        >
          <Text style={styles.botonCantidadTexto}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Nuevo Pedido</Text>

      {loading && products.length === 0 ? (
        <ActivityIndicator size="large" color="#1A365D" />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={getProducts} />
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>No hay productos disponibles</Text>
          }
        />
      )}

      <View style={styles.resumen}>
        <Text>Subtotal: $ {subtotal.toFixed(0)}</Text>
        <Text>IVA (19%): $ {iva.toFixed(0)}</Text>
        <Text style={styles.total}>TOTAL: $ {total.toFixed(0)}</Text>

        <TouchableOpacity
          style={[
            styles.botonGuardar,
            (total === 0 || loading) && styles.botonDisabled
          ]}
          onPress={guardarPedido}
          disabled={total === 0 || loading}
        >
          <Text style={styles.botonGuardarTexto}>Guardar Pedido</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F7FA'
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1A365D'
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    elevation: 5
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12
  },
  productInfo: {
    flex: 1
  },
  nombre: {
    fontWeight: 'bold',
    fontSize: 16
  },
  stock: {
    marginTop: 4,
    color: '#4A5568'
  },
  precio: {
    fontWeight: 'bold',
    color: '#1A365D'
  },
  botones: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15
  },
  botonCantidad: {
    backgroundColor: '#1A365D',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10
  },
  botonCantidadTexto: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold'
  },
  cantidad: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  resumen: {
    marginTop: 20,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15
  },
  total: {
    fontWeight: 'bold',
    fontSize: 20,
    color: 'green',
    marginTop: 8
  },
  botonGuardar: {
    marginTop: 16,
    backgroundColor: '#1A365D',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center'
  },
  botonGuardarTexto: {
    color: 'white',
    fontWeight: 'bold'
  },
  botonDisabled: {
    opacity: 0.45
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    color: '#4A5568'
  }
});
