import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { useRouter } from 'expo-router';

export default function RegistrarGarantia() {
  const [serial, setSerial] = useState('');
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    setScanned(true);
    setSerial(data);
    Alert.alert('✅ QR Code Lido', `Número de série: ${data}`);
  };

  const handleSubmit = () => {
    if (!serial.trim() || serial.length < 5) {
      Alert.alert('Erro', 'Insira ou escaneie um número de série válido.');
      return;
    }

    // Enviar para o banco de dados ou API aqui
    Alert.alert('🎉 Garantia Registrada', `Produto com série "${serial}" registrado com sucesso.`);
    setSerial('');
    setScanned(false);
  };

  if (hasPermission === null) return <Text>Solicitando permissão da câmera...</Text>;
  if (hasPermission === false) return <Text>Permissão negada. Ative a câmera nas configurações.</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registrar Garantia</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o número de série"
        value={serial}
        onChangeText={setSerial}
      />

      <Text style={styles.or}>Ou escaneie o QR Code:</Text>

      <View style={styles.scannerBox}>
        <BarCodeScanner
          onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
          style={StyleSheet.absoluteFillObject}
        />
      </View>

      {scanned && (
        <TouchableOpacity onPress={() => setScanned(false)} style={styles.rescanBtn}>
          <Text style={styles.rescanText}>🔄 Escanear novamente</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
        <Text style={styles.submitText}>Registrar Garantia</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 16,
  },
  or: {
    textAlign: 'center',
    marginBottom: 8,
    fontSize: 16,
    color: '#555',
  },
  scannerBox: {
    height: 250,
    width: '100%',
    overflow: 'hidden',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#00CED1',
    marginBottom: 12,
  },
  rescanBtn: {
    alignSelf: 'center',
    marginBottom: 16,
  },
  rescanText: {
    color: '#007AFF',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
  submitBtn: {
    backgroundColor: '#DC143C',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 8,
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
