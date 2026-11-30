import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <View style={styles.message}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.text}>Products coming next.</Text>
        </View>
      ) : (
        <View style={styles.message}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.text}>Go back to Home and pick a category.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  message: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#0F172A',
  },
  text: {
    marginTop: 8,
    fontSize: 15,
    textAlign: 'center',
    color: '#475569',
  },
});
