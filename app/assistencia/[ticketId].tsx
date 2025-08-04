import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function TicketStatus() {
  const { ticketId } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Status da Solicitação</Text>
      <Text style={styles.label}>ID do Ticket:</Text>
      <Text style={styles.text}>{ticketId}</Text>

      <Text style={styles.label}>Status:</Text>
      <Text style={styles.text}>Em andamento</Text>

      <Text style={styles.label}>Responsável:</Text>
      <Text style={styles.text}>Técnico João Silva</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', gap: 12 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  label: { fontWeight: 'bold' },
  text: { fontSize: 16 },
});
