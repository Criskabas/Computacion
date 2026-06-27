import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  ToastAndroid,
  View
} from 'react-native';
import { OrderSummary } from '../../../domain/entities/Order';
import FacturasViewModel from './ViewModel';

export const FacturasScreen = () => {
  const { orders, loading, errorMessage, getOrders } = FacturasViewModel();

  useEffect(() => {
    if (errorMessage !== '') {
      ToastAndroid.show(errorMessage, ToastAndroid.LONG);
    }
  }, [errorMessage]);

  const renderItem = ({ item }: { item: OrderSummary }) => (
    <View style={styles.card}>
      <Text style={styles.codigo}>{item.code}</Text>
      <Text>Fecha: {String(item.created_at).substring(0, 10)}</Text>
      <Text>Cliente: {item.client || 'Sin cliente'}</Text>
      <Text>Subtotal: $ {Number(item.subtotal).toFixed(0)}</Text>
      <Text>IVA: $ {Number(item.iva).toFixed(0)}</Text>
      <Text style={styles.valor}>$ {Number(item.total).toFixed(0)}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Ultimas Facturas</Text>

      {loading && orders.length === 0 ? (
        <ActivityIndicator size="large" color="#1A365D" />
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={getOrders} />
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>No hay facturas para mostrar</Text>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A365D',
    marginBottom: 20
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 5
  },
  codigo: {
    fontWeight: 'bold',
    fontSize: 18
  },
  valor: {
    marginTop: 10,
    fontWeight: 'bold',
    color: 'green'
  },
  emptyText: {
    textAlign: 'center',
    color: '#4A5568',
    marginTop: 30
  }
});
