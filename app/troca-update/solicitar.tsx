import { View, Text, TextInput, Button, Picker, ScrollView } from 'react-native';
import { useState } from 'react';

export default function SolicitarTrocaUpgrade() {
  const [tipo, setTipo] = useState<'troca' | 'upgrade'>('troca');
  const [produto, setProduto] = useState('');
  const [motivo, setMotivo] = useState('');

  const handleSubmit = () => {
    // Aqui seria enviado para o backend
    alert(`Solicitação enviada: ${tipo.toUpperCase()}`);
  };

  return (
    <ScrollView className="flex-1 p-4 bg-white">
      <Text className="text-2xl font-bold mb-4">Solicitar Troca ou Upgrade</Text>

      <Text className="mb-2">Tipo de Solicitação:</Text>
      <Picker selectedValue={tipo} onValueChange={setTipo}>
        <Picker.Item label="Troca" value="troca" />
        <Picker.Item label="Upgrade" value="upgrade" />
      </Picker>

      <Text className="mt-4 mb-2">Produto:</Text>
      <TextInput
        placeholder="Modelo do produto"
        className="border p-2 rounded mb-4"
        value={produto}
        onChangeText={setProduto}
      />

      <Text className="mb-2">Motivo da solicitação:</Text>
      <TextInput
        placeholder="Descreva o motivo"
        multiline
        className="border p-2 rounded h-32"
        value={motivo}
        onChangeText={setMotivo}
      />

      <Button title="Enviar Solicitação" onPress={handleSubmit} />
    </ScrollView>
  );
}
