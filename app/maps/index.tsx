import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Modal, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';

const lojas = [
  {
    id: 1,
    nome: 'Loja Central',
    latitude: -8.8383,
    longitude: 13.2344,
    gerente: 'Carlos Silva',
    telefone: '+244923456789',
    whatsapp: '+244923456789',
  },
  {
    id: 2,
    nome: 'Loja Benfica',
    latitude: -8.9115,
    longitude: 13.2655,
    gerente: 'Ana Paula',
    telefone: '+244922112233',
    whatsapp: '+244922112233',
  },
  {
    id: 3,
    nome: 'Loja Cazenga',
    latitude: -8.8261,
    longitude: 13.2591,
    gerente: 'João Pedro',
    telefone: '+244924998877',
    whatsapp: '+244924998877',
  },
];

export default function LojasScreen() {
  const [location, setLocation] = useState(null);
  const [selectedLoja, setSelectedLoja] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const mapRef = useRef(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Permissão de localização negada');
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
    })();
  }, []);

  const encontrarLojaMaisProxima = () => {
    if (!location) return;

    let menorDistancia = Infinity;
    let lojaMaisProxima = null;

    lojas.forEach(loja => {
      const distancia = Math.sqrt(
        Math.pow(loja.latitude - location.latitude, 2) +
        Math.pow(loja.longitude - location.longitude, 2)
      );
      if (distancia < menorDistancia) {
        menorDistancia = distancia;
        lojaMaisProxima = loja;
      }
    });

    if (lojaMaisProxima && mapRef.current) {
      mapRef.current.animateToRegion({
        latitude: lojaMaisProxima.latitude,
        longitude: lojaMaisProxima.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  };

  const abrirWhatsapp = (numero) => {
    Linking.openURL(`https://wa.me/${numero.replace('+', '')}`);
  };

  const ligar = (numero) => {
    Linking.openURL(`tel:${numero}`);
  };

  return (
    <View style={{ flex: 1 }}>
      <MapView
        ref={mapRef}
        style={{ flex: 1 }}
        initialRegion={{
          latitude: -8.8383,
          longitude: 13.2344,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        }}
      >
        {lojas.map(loja => (
          <Marker
            key={loja.id}
            coordinate={{ latitude: loja.latitude, longitude: loja.longitude }}
            title={loja.nome}
            description={`Gerente: ${loja.gerente}`}
            onPress={() => {
              setSelectedLoja(loja);
              setModalVisible(true);
            }}
          >
            <Ionicons name="storefront" size={28} color="crimson" />
          </Marker>
        ))}
      </MapView>

      {/* Botão flutuante */}
      <TouchableOpacity
        onPress={encontrarLojaMaisProxima}
        style={styles.botao}
      >
        <Ionicons name="locate" size={24} color="white" />
        <Text style={styles.textoBotao}>Loja mais próxima</Text>
      </TouchableOpacity>

      {/* Modal de informações da loja */}
<Modal visible={modalVisible} animationType="slide" transparent>
  <View style={styles.modalContainer}>
    <View style={styles.modalBox}>
      <Text style={styles.modalTitulo}>{selectedLoja?.nome}</Text>
      <Text>Gerente: {selectedLoja?.gerente}</Text>
      <Text>Telefone: {selectedLoja?.telefone}</Text>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 16 }}>
        <TouchableOpacity onPress={() => ligar(selectedLoja?.telefone)} style={styles.botaoAcao}>
          <Ionicons name="call" size={20} color="white" />
          <Text style={{ color: 'white' }}>Ligar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => abrirWhatsapp(selectedLoja?.whatsapp)} style={styles.botaoAcao}>
          <Ionicons name="logo-whatsapp" size={20} color="white" />
          <Text style={{ color: 'white' }}>WhatsApp</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            Linking.openURL(
              `https://www.google.com/maps/dir/?api=1&destination=${selectedLoja?.latitude},${selectedLoja?.longitude}`
            )
          }
          style={styles.botaoAcao}
        >
          <Ionicons name="navigate" size={20} color="white" />
          <Text style={{ color: 'white' }}>Como chegar</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.fechar}>
        <Text style={{ color: '#00CED1' }}>Fechar</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  botao: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#DC143C',
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  textoBotao: {
    color: 'white',
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#000000aa',
    padding: 16,
  },
  modalBox: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
  },
  modalTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  botaoAcao: {
    backgroundColor: '#DC143C',
    padding: 10,
    borderRadius: 8,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  fechar: {
    marginTop: 20,
    alignSelf: 'flex-end',
  },
});
