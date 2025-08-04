import { View, Text, Button } from 'react-native';
import { router } from 'expo-router';

export default function TrocaUpgradeIndex() {
  return (
    <View className="flex-1 p-4 bg-white">
      <Text className="text-2xl font-bold mb-4">Troca e Upgrade</Text>

      <Button title="Solicitar Troca ou Upgrade" onPress={() => router.push('/troca-upgrade/solicitar')} />

      <View className="mt-6">
        <Text className="text-base text-gray-600">
          Aqui você pode solicitar a troca de produtos comprados recentemente ou pedir um upgrade pagando a diferença.
        </Text>
      </View>
    </View>
  );
}
