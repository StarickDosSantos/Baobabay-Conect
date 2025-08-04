import { View, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function StatusPedido() {
  const { pedidoId } = useLocalSearchParams();

  // Simulação de status
  const status = 'Em análise';

  return (
    <View className="flex-1 p-4 bg-white">
      <Text className="text-xl font-bold">Status da Solicitação</Text>
      <Text className="mt-4 text-base">Pedido ID: {pedidoId}</Text>
      <Text className="mt-2 text-base">Status atual: {status}</Text>
    </View>
  );
}
