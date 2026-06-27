import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View
} from 'react-native';
import { Quotation } from '../../../domain/entities/Quotation';
import CotizacionesViewModel from './ViewModel';

export const CotizacionesScreen = () => {
  const {
    client,
    total,
    expiration_date,
    quotations,
    loading,
    errorMessage,
    successMessage,
    onChange,
    createQuotation,
    getQuotations
  } = CotizacionesViewModel();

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

  const renderItem = ({ item }: { item: Quotation }) => (
    <View style={styles.card}>
      <Text style={styles.codigo}>COT-{String(item.id || '').padStart(3, '0')}</Text>
      <Text>Cliente: {item.client}</Text>
      <Text>Vence: {String(item.expiration_date).substring(0, 10)}</Text>
      <Text style={styles.valor}>$ {Number(item.total).toFixed(0)}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cotizaciones</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Cliente"
          value={client}
          onChangeText={(text) => onChange('client', text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Total"
          keyboardType="numeric"
          value={total}
          onChangeText={(text) => onChange('total', text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Vence YYYY-MM-DD"
          value={expiration_date}
          onChangeText={(text) => onChange('expiration_date', text)}
        />
        <TouchableOpacity
          style={[styles.boton, loading && styles.botonDisabled]}
          onPress={createQuotation}
          disabled={loading}
        >
          <Text style={styles.textoBoton}>Guardar Cotizacion</Text>
        </TouchableOpacity>
      </View>

      {loading && quotations.length === 0 ? (
        <ActivityIndicator size="large" color="#1A365D" />
      ) : (
        <FlatList
          data={quotations}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={getQuotations} />
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>No hay cotizaciones para mostrar</Text>
          }
        />
      )}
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
    color: '#1A365D',
    marginBottom: 20
  },
  form: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 3
  },
  input: {
    backgroundColor: '#F5F7FA',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10
  },
  boton: {
    backgroundColor: '#1A365D',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center'
  },
  textoBoton: {
    color: 'white',
    fontWeight: 'bold'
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
    color: '#1A365D'
  },
  botonDisabled: {
    opacity: 0.45
  },
  emptyText: {
    textAlign: 'center',
    color: '#4A5568',
    marginTop: 30
  }
});
