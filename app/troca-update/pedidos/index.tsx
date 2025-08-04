import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';

const pedidosSimulados = [
  {
    id: '1',
    produto: 'iPhone 13 Pro Max',
    imagem: 'https://via.placeholder.com/100',
    status: 'Entregue',
    data: '10/07/2025',
    valor: '1.200.000 AKZ',
  },
  {
    id: '2',
    produto: 'Samsung Galaxy S23',
    imagem: 'https://via.placeholder.com/100',
    status: 'Em andamento',
    data: '15/07/2025',
    valor: '950.000 AKZ',
  },
  {
    id: '3',
    produto: 'Huawei Y9',
    imagem: 'https://via.placeholder.com/100',
    status: 'Cancelado',
    data: '20/07/2025',
    valor: '300.000 AKZ',
  },
  {
    id: '4',
    produto: 'MacBook Pro M1',
    imagem: 'https://via.placeholder.com/100',
    status: 'Entregue',
    data: '25/07/2025',
    valor: '2.800.000 AKZ',
  },
];

export default function ListaPedidos() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.imagem }} style={styles.imagem} />
      <Text style={styles.produto}>{item.produto}</Text>
      <Text style={styles.status}>Status: {item.status}</Text>
      <Text style={styles.data}>Data: {item.data}</Text>
      <Text style={styles.valor}>Valor: {item.valor}</Text>
      <TouchableOpacity style={styles.botao}>
        <Text style={styles.botaoTexto}>Ver detalhes</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meus Pedidos</Text>
      <FlatList
        data={pedidosSimulados}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.lista}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  lista: {
    paddingBottom: 100,
  },
  card: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    margin: 8,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  imagem: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginBottom: 8,
  },
  produto: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  status: {
    fontSize: 14,
    marginTop: 4,
    color: '#444',
  },
  data: {
    fontSize: 13,
    color: '#666',
  },
  valor: {
    fontSize: 15,
    fontWeight: '600',
    marginVertical: 6,
  },
  botao: {
    backgroundColor: '#00CED1',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
