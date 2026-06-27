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
import { Product } from '../../../domain/entities/Product';
import InventarioViewModel from './ViewModel';

export const InventarioScreen = () => {
  const { products, loading, errorMessage, getProducts } = InventarioViewModel();

  useEffect(() => {
    if (errorMessage !== '') {
      ToastAndroid.show(errorMessage, ToastAndroid.LONG);
    }
  }, [errorMessage]);

  const renderItem = ({ item }: { item: Product }) => (
    <View style={styles.card}>
      <View>
        <Text style={styles.nombre}>{item.name}</Text>
        <Text
          style={[
            styles.stock,
            { color: item.stock > 0 ? 'green' : 'red' }
          ]}
        >
          Disponible: {item.stock}
        </Text>
      </View>

      <View
        style={[
          styles.indicador,
          { backgroundColor: item.stock > 0 ? 'green' : 'red' }
        ]}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Inventarios</Text>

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
            <Text style={styles.emptyText}>No hay productos para mostrar</Text>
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
    marginBottom: 20,
    color: '#1A365D'
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 15,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 5
  },
  nombre: {
    fontSize: 17,
    fontWeight: 'bold'
  },
  stock: {
    fontWeight: 'bold',
    marginTop: 4
  },
  indicador: {
    width: 25,
    height: 25,
    borderRadius: 50
  },
  emptyText: {
    textAlign: 'center',
    color: '#4A5568',
    marginTop: 30
  }
});
