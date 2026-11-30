import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert(product.name, 'Cart is coming soon.');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          renderItem={({ item }) => (
            <View style={styles.column}>
              <ProductCard product={item} onAdd={handleAdd} />
            </View>
          )}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <View>
              <Text style={styles.heading}>{category.name}</Text>
              <Text style={styles.count}>
                {categoryProducts.length}{' '}
                {categoryProducts.length === 1 ? 'item' : 'items'}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.title}>No products yet</Text>
              <Text style={styles.text}>
                {category.name} has no items right now. Please check back later.
              </Text>
            </View>
          }
        />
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
  list: {
    padding: 16,
    gap: 12,
  },
  row: {
    justifyContent: 'space-between',
  },
  column: {
    width: '48.5%',
  },
  count: {
    marginTop: 4,
    fontSize: 14,
    color: '#475569',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: 8,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F172A',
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
