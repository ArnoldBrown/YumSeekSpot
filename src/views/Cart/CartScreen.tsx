// src/views/Cart/CartScreen.tsx
import React from 'react';
import { View, FlatList, Text, TouchableOpacity } from 'react-native';
import { useCartViewModel } from '../../viewmodels/CartViewModel';
import Header from '../components/Header';
import CartItemCard from '../components/CartItemCard';

const CartScreen = () => {
  const { cart, total, increase, decrease, removeFromCart, clearCart } = useCartViewModel();

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#f9f9f9' }}>
      <Header title="Your Cart" />

      {cart.length === 0 ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 18, color: '#666' }}>Your cart is empty 🍽️</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <CartItemCard
                item={item}
                onIncrease={() => increase(item.id)}
                onDecrease={() => decrease(item.id)}
                onRemove={() => removeFromCart(item.id)}
              />
            )}
          />

          <View
            style={{
              padding: 16,
              backgroundColor: '#fff',
              borderRadius: 12,
              marginTop: 10,
            }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 18, fontWeight: '600' }}>Total</Text>
              <Text style={{ fontSize: 18, fontWeight: '700', color: '#ff6347' }}>
                ₹{total.toFixed(2)}
              </Text>
            </View>

            <TouchableOpacity
              onPress={clearCart}
              style={{
                backgroundColor: '#ff6347',
                paddingVertical: 10,
                borderRadius: 8,
                marginTop: 16,
              }}>
              <Text
                style={{
                  color: '#fff',
                  textAlign: 'center',
                  fontSize: 16,
                  fontWeight: '600',
                }}>
                Clear Cart
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

export default CartScreen;
