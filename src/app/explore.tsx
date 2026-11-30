import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore Campus Life</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>📝 Exam week</Text>
          <Text style={styles.cardText}>Restock pens, sticky notes and a quick snack.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🛏️ New hostel room</Text>
          <Text style={styles.cardText}>A desk lamp and an extension board go a long way.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>💧 Long lab days</Text>
          <Text style={styles.cardText}>Carry a refillable bottle between classes.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  content: {
    padding: 16,
    paddingBottom: 96,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#0F172A',
  },
  cardText: {
    marginTop: 4,
    fontSize: 14,
    color: '#475569',
  },
});
