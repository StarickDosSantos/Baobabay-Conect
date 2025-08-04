import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

const mockProduct = {
  id: '1',
  name: 'Samsung Galaxy S21',
  price: 1999999,
  description: 'Smartphone com câmera poderosa, ótimo desempenho e design moderno.',
  specs: {
    tela: '6.8 polegadas AMOLED',
    memoria: '8GB RAM',
    armazenamento: '256GB',
    bateria: '5000mAh',
    sistema: 'Android 13',
  },
  images: [
    'https://images.vodafone.co.uk/gbnnsauqav4t/FUNw80hKhR909SLf8iRwW/8bf90af93645ce33b250b75018f50d5b/Samsung_Galaxy_S25_Ultra_titanium_silverblue-full-product-front-600_v2.png',
    'https://images.vodafone.co.uk/gbnnsauqav4t/6QKa1wXuOmnwi2aCdwZHSS/0e2be1c4f1eaa191b282b65e39f60a7c/Samsung_Galaxy_S25_Ultra_titanium_silverblue-full-product-left-600.png',
  ],
};

export default function ProductDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const product = mockProduct; // Aqui você buscaria pelo ID real

  return (
    <ScrollView style={styles.container}>
      <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
        {product.images.map((img, index) => (
          <Image key={index} source={{ uri: img }} style={styles.image} />
        ))}
      </ScrollView>

      <View style={styles.content}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{product.price.toLocaleString()} Kz</Text>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => Linking.openURL(`https://wa.me/244900000000?text=Olá, quero saber mais sobre o produto ${product.name}`)}
        >
          <Text style={styles.btnText}>Conversar via WhatsApp</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, { backgroundColor: '#333' }]}>
          <Text style={styles.btnText}>Comprar Agora</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Descrição</Text>
        <Text style={styles.description}>{product.description}</Text>

        <Text style={styles.sectionTitle}>Especificações Técnicas</Text>
        <View style={styles.specs}>
          {Object.entries(product.specs).map(([key, value]) => (
            <View key={key} style={styles.specItem}>
              <Text style={styles.specKey}>{key.toUpperCase()}</Text>
              <Text style={styles.specValue}>{value}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
          <Text style={{ textAlign: 'center', color: '#DC143C', fontWeight: 'bold' }}>← Voltar ao Catálogo</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const WIDTH = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  image: {
    width: WIDTH,
    height: 250,
    resizeMode: 'contain',
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  price: {
    fontSize: 18,
    color: '#DC143C',
    marginBottom: 16,
  },
  btn: {
    backgroundColor: '#DC143C',
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: '#333',
  },
  specs: {
    marginTop: 10,
    gap: 10,
  },
  specItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    elevation: 1,
  },
  specKey: {
    fontWeight: '600',
    color: '#555',
  },
  specValue: {
    color: '#333',
  },
});
