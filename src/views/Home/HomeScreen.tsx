// src/views/Home/HomeScreen.tsx
import React from 'react';
import { View, FlatList, ActivityIndicator } from 'react-native';
import { useHomeViewModel } from '../../viewmodels/HomeViewModel';
import { useCartStore } from '../../store/useCartStore';
import FoodCard from '../components/FoodCard';
import Header from '../components/Header';
import Spacer from '../components/Spacer';

const HomeScreen = () => {
  const { foods, loading } = useHomeViewModel();
  const addToCart = useCartStore((state) => state.addToCart);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#ff6347" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#f9f9f9' }}>
      <Header title="YumSeek" />
      <FlatList
        data={foods}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <FoodCard item={item} onAdd={() => addToCart(item)} />
        )}
        ItemSeparatorComponent={() => <Spacer height={12} />}
      />
    </View>
  );
};

export default HomeScreen;
