import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.brand}>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.tagline}>Ready for your next class</Text>
        </View>
        <View style={styles.locationBadge}>
          <Text style={styles.locationText}>📍 North Campus</Text>
        </View>
      </View>

      <View style={styles.searchArea}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search notebooks, snacks, bottles..."
          placeholderTextColor="#64748B"
          accessibilityLabel="Search campus essentials"
        />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.intro}>
          Browse stationery, snacks, study gear, bottles and room essentials picked for
          life on campus.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: 16,
    backgroundColor: '#1E3A8A',
  },
  brand: {
    flexShrink: 1,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  tagline: {
    marginTop: 2,
    fontSize: 14,
    color: '#DBEAFE',
  },
  locationBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#FACC15',
  },
  locationText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
  },
  searchArea: {
    padding: 16,
    paddingBottom: 0,
  },
  searchInput: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    fontSize: 16,
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 16,
    paddingBottom: 96,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  intro: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: '#475569',
  },
});
