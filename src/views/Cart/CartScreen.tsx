import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useCartViewModel } from '../../viewmodels/CartViewModel';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import EmptyView from '../components/EmptyView';

const CartScreen = () => {
  const { items, total, removeFromCart, clearCart } = useCartViewModel();

  if (items.length === 0) return <EmptyView message="Your cart is empty!" />;

  return (
    <View style={styles.container}>
      <Header title="Your Cart" />
      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>₹{item.price}</Text>
            <AppButton title="Remove" onPress={() => removeFromCart(item.id)} />
          </View>
        )}
      />
      <Text style={styles.total}>Total: ₹{total}</Text>
      <AppButton title="Clear Cart" onPress={clearCart} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  card: {
    backgroundColor: '#fff',
    marginVertical: 6,
    padding: 10,
    borderRadius: 8,
    elevation: 2,
  },
  name: { fontSize: 16, fontWeight: '500' },
  total: { fontSize: 18, fontWeight: 'bold', marginTop: 16 },
});

export default CartScreen;
