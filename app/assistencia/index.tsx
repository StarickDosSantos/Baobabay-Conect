import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const Assistencia = () => {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Assistência Técnica e Garantia</Text>
      <Text style={styles.description}>
        Aqui você pode registrar sua garantia, abrir uma solicitação de suporte ou acompanhar o status de uma solicitação já aberta.
      </Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/assistencia/registrar')}>
        <Ionicons name="document-text-outline" size={22} color="#fff" style={styles.icon} />
        <Text style={styles.buttonText}>Registrar Garantia</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/assistencia/abrir-ticket')}>
        <Ionicons name="chatbubble-ellipses-outline" size={22} color="#fff" style={styles.icon} />
        <Text style={styles.buttonText}>Abrir Ticket de Suporte</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/assistencia/ver-tickets')}>
        <Ionicons name="eye-outline" size={22} color="#fff" style={styles.icon} />
        <Text style={styles.buttonText}>Ver Meus Tickets</Text>
      </TouchableOpacity>

      <View style={styles.howItWorks}>
        <Text style={styles.sectionTitle}>Como funciona?</Text>
        <Text style={styles.step}>• Registre a garantia após a compra com o número da fatura e dados do produto.</Text>
        <Text style={styles.step}>• Caso tenha um problema, abra um ticket de suporte com a descrição e imagens.</Text>
        <Text style={styles.step}>• Nossa equipe analisará e entrará em contato com instruções ou agendamento.</Text>
        <Text style={styles.step}>• Você pode acompanhar o status do suporte em tempo real.</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 10,
    color: '#DC143C',
  },
  description: {
    fontSize: 16,
    color: '#444',
    marginBottom: 20,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DC143C',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  howItWorks: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#F0F8F8',
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  step: {
    fontSize: 15,
    color: '#555',
    marginBottom: 5,
  },
});

export default Assistencia;
