import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      {imageFailed ? (
        <View style={styles.fallback}>
          <Text style={styles.fallbackText}>Image unavailable</Text>
        </View>
      ) : (
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          accessibilityLabel={product.name}
          onError={() => setImageFailed(true)}
        />
      )}
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
          onPress={() => onAdd(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  image: {
    width: '100%',
    height: 72,
    resizeMode: 'contain',
  },
  fallback: {
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
  },
  fallbackText: {
    fontSize: 12,
    color: '#475569',
  },
  name: {
    marginTop: 10,
    minHeight: 40,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    color: '#0F172A',
  },
  quantity: {
    marginTop: 4,
    fontSize: 13,
    color: '#64748B',
  },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  addButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#1E3A8A',
  },
  pressed: {
    opacity: 0.6,
  },
  addText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
