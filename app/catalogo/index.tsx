import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, router, useRouter } from 'expo-router';  

const categories = ['Todos', 'Telefones', 'Assessórios', 'Computadores', 'outros'];
const marcas = ['Todas', 'Samsung', 'Apple', 'Tiok', 'Itel', 'Huawei'];

const mockProducts = [
  {
    id: '1',
    name: 'Samsung Galaxy S21',
    price: 1999999,
    category: 'Telefones',
    brand: 'Samsung',
    images: [
      'https://images.vodafone.co.uk/gbnnsauqav4t/FUNw80hKhR909SLf8iRwW/8bf90af93645ce33b250b75018f50d5b/Samsung_Galaxy_S25_Ultra_titanium_silverblue-full-product-front-600_v2.png',
      'https://images.vodafone.co.uk/gbnnsauqav4t/6QKa1wXuOmnwi2aCdwZHSS/0e2be1c4f1eaa191b282b65e39f60a7c/Samsung_Galaxy_S25_Ultra_titanium_silverblue-full-product-left-600.png',
    ],
  },
  {
    id: '2',
    name: 'Oraimo OPN',
    price: 15000,
    category: 'Assessórios',
    brand: 'Assessórios',
    images: [
      'https://www.blessingcomputers.com/wp-content/uploads/2024/02/ORAIMO-OPN_5OD.png',
      'https://via.placeholder.com/300x200.png?text=Camisa+2',
    ],
  },
  {
    id: '3',
    name: '2017 Apple Macbook Pro',
    price: 300000,
    category: 'Computadores',
    brand: 'Apple',
    images: [
      'https://www.blessingcomputers.com/wp-content/uploads/2023/11/Apple-Macbook-1.jpg',
      'https://via.placeholder.com/300x200.png?text=Relogio+2',
    ],
  },
  {
    id: '4',
    name: 'Carregador Realex Ultra R-001',
    price: 12000,
    category: 'Assessórios',
    brand: 'Realex',
    images: [
      'https://www.blessingcomputers.com/wp-content/uploads/2025/04/Realex-Ultra-fast-Car-charger.-Realex-RC-001.jpeg',
      'https://via.placeholder.com/300x200.png?text=Mochila+2',
    ],
  },
];

const ProductCard = ({ product }: any) => (
  <View style={styles.card}>
    <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
      {product.images.map((img: string, index: number) => (
        <Image
          key={index}
          source={{ uri: img }}
          style={styles.image}
          resizeMode="cover"
        />
      ))}
    </ScrollView>
    <Text style={styles.name}>{product.name}</Text>
    <Text style={styles.price}>{product.price.toLocaleString()} Kz</Text>
    <TouchableOpacity style={styles.button} onPress={() => router.push(`/catalogo/${product.id}`)}>
      <Text style={styles.buttonText}>Ver Detalhes</Text>
    </TouchableOpacity>

  </View>
);

export default function CatalogScreen() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedBrand, setSelectedBrand] = useState('Todas');
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const filteredProducts = mockProducts.filter((product) => {
    const matchCategory =
      selectedCategory === 'Todos' || product.category === selectedCategory;
    const matchBrand =
      selectedBrand === 'Todas' || product.brand === selectedBrand;
    const matchSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchPrice =
      maxPrice === '' || product.price <= parseInt(maxPrice);

    return matchCategory && matchBrand && matchSearch && matchPrice;
  });


  return (
    <View style={styles.container}>
      {/* Barra de Pesquisa */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#aaa" />
        <TextInput
          placeholder="Pesquisar..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Filtros por Categoria */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryBtn,
              selectedCategory === cat && styles.categoryBtnActive,
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === cat && styles.categoryTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Filtro por Marca */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {marcas.map((marca) => (
          <TouchableOpacity
            key={marca}
            style={[
              styles.categoryBtn,
              selectedBrand === marca && styles.categoryBtnActive,
            ]}
            onPress={() => setSelectedBrand(marca)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedBrand === marca && styles.categoryTextActive,
              ]}
            >
              {marca}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Filtro por Preço Máximo */}
      <View style={styles.priceFilter}>
        <Text style={{ fontWeight: '600', marginRight: 6 }}>Preço até:</Text>
        <TextInput
          placeholder="Ex: 20000"
          value={maxPrice}
          onChangeText={setMaxPrice}
          keyboardType="numeric"
          style={styles.priceInput}
        />
      </View>

      {/* Lista de Produtos */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const CARD_WIDTH = Dimensions.get('window').width / 2 - 20;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 10,
    elevation: 2,
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  categoryScroll: {
    marginBottom: 10,
  },
  categoryBtn: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    backgroundColor: '#ddd',
    borderRadius: 20,
    marginRight: 10,
  },
  categoryBtnActive: {
    backgroundColor: '#DC143C',
  },
  categoryText: {
    color: '#333',
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#fff',
  },
  priceFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 6,
  },
  priceInput: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    fontSize: 14,
    elevation: 2,
  },
  grid: {
    paddingBottom: 50,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
  },
  image: {
    width: CARD_WIDTH,
    height: 120,
    resizeMode: 'contain',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
    marginHorizontal: 10,
  },
  price: {
    fontSize: 14,
    color: '#DC143C',
    marginHorizontal: 10,
    marginTop: 4,
  },
  button: {
    marginTop: 10,
    marginHorizontal: 10,
    marginBottom: 12,
    backgroundColor: '#DC143C',
    paddingVertical: 6,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
});
