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
import { Note } from '../../../domain/entities/Note';
import AnotacionesViewModel from './ViewModel';

export const AnotacionesScreen = () => {
  const {
    note,
    notes,
    loading,
    errorMessage,
    successMessage,
    setNote,
    saveNote,
    getNotes
  } = AnotacionesViewModel();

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

  const renderItem = ({ item }: { item: Note }) => (
    <View style={styles.card}>
      <Text>{item.description}</Text>
      {item.created_at ? (
        <Text style={styles.fecha}>{String(item.created_at).substring(0, 10)}</Text>
      ) : null}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Notas de Visita</Text>

      <TextInput
        style={styles.input}
        placeholder="Escriba una observacion"
        multiline
        value={note}
        onChangeText={setNote}
      />

      <TouchableOpacity
        style={[styles.boton, loading && styles.botonDisabled]}
        onPress={saveNote}
        disabled={loading}
      >
        <Text style={styles.textoBoton}>Guardar</Text>
      </TouchableOpacity>

      <Text style={styles.subtitulo}>Historial reciente</Text>

      {loading && notes.length === 0 ? (
        <ActivityIndicator size="large" color="#1A365D" />
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={getNotes} />
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>No hay notas para mostrar</Text>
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
  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 15
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    height: 120,
    textAlignVertical: 'top'
  },
  boton: {
    marginTop: 20,
    backgroundColor: '#1A365D',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center'
  },
  textoBoton: {
    color: 'white',
    fontWeight: 'bold'
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 15,
    borderRadius: 15,
    elevation: 5
  },
  fecha: {
    color: '#4A5568',
    marginTop: 8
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
