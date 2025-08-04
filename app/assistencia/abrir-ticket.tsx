import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function AbrirTicket() {
  const [descricao, setDescricao] = useState('');

  const handleAbrir = () => {
    alert('Solicitação de suporte aberta com sucesso!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Abrir Suporte Técnico</Text>
      <TextInput
        placeholder="Descreva o problema"
        style={[styles.input, { height: 120 }]}
        value={descricao}
        onChangeText={setDescricao}
        multiline
      />
      <Button title="Enviar Solicitação" onPress={handleAbrir} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    textAlignVertical: 'top'
  }
});
