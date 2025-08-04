import { View, Text, Image, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

const mockProduto = {
  nome: 'Tênis Esportivo',
  preco: '25.000 Kz',
  imagens: [
    'https://via.placeholder.com/300.png?text=Imagem+1',
    'https://via.placeholder.com/300.png?text=Imagem+2',
    'https://via.placeholder.com/300.png?text=Imagem+3',
  ],
  tamanhos: ['38', '39', '40', '41', '42'],
  cores: ['Preto', 'Branco', 'Azul'],
  operadorWhatsApp: '+244912345678',
};

export default function ProdutoScreen() {
  const { produtoId } = useLocalSearchParams();
  const [tamanhoSelecionado, setTamanhoSelecionado] = useState<string | null>(null);
  const [corSelecionada, setCorSelecionada] = useState<string | null>(null);

  const abrirWhatsApp = () => {
    const url = `https://wa.me/${mockProduto.operadorWhatsApp.replace('+', '')}?text=Olá! Gostaria de saber mais sobre o produto: ${mockProduto.nome}`;
    Linking.openURL(url);
  };

  return (
    <ScrollView className="p-4 bg-white flex-1">
      <Text className="text-2xl font-bold mb-2">{mockProduto.nome}</Text>
      <Text className="text-lg text-gray-600 mb-4">{mockProduto.preco}</Text>

      {/* Galeria de imagens */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
        {mockProduto.imagens.map((img, index) => (
          <Image
            key={index}
            source={{ uri: img }}
            className="w-64 h-64 rounded-lg mr-4"
            resizeMode="cover"
          />
        ))}
      </ScrollView>

      {/* Tamanhos */}
      <Text className="text-lg font-semibold mb-2">Tamanho</Text>
      <View className="flex-row flex-wrap gap-2 mb-4">
        {mockProduto.tamanhos.map((tamanho) => (
          <TouchableOpacity
            key={tamanho}
            className={`px-4 py-2 rounded-full border ${
              tamanhoSelecionado === tamanho ? 'bg-black text-white' : 'border-gray-400'
            }`}
            onPress={() => setTamanhoSelecionado(tamanho)}
          >
            <Text className={tamanhoSelecionado === tamanho ? 'text-white' : 'text-black'}>
              {tamanho}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Cores */}
      <Text className="text-lg font-semibold mb-2">Cor</Text>
      <View className="flex-row flex-wrap gap-2 mb-6">
        {mockProduto.cores.map((cor) => (
          <TouchableOpacity
            key={cor}
            className={`px-4 py-2 rounded-full border ${
              corSelecionada === cor ? 'bg-black text-white' : 'border-gray-400'
            }`}
            onPress={() => setCorSelecionada(cor)}
          >
            <Text className={corSelecionada === cor ? 'text-white' : 'text-black'}>{cor}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Botão de WhatsApp */}
      <TouchableOpacity
        onPress={abrirWhatsApp}
        className="bg-green-600 py-4 rounded-xl items-center"
      >
        <Text className="text-white font-bold text-lg">Conversar com Operador via WhatsApp</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
