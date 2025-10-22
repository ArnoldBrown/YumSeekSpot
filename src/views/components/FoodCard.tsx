// src/views/components/FoodCard.tsx
import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Food } from '../../models/Food';

interface Props {
  item: Food;
  onAdd: () => void;
}

const FoodCard = ({ item, onAdd }: Props) => {
  return (
    <View
      style={{
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
      }}>
      <Image
        source={{ uri: item.image }}
        style={{ height: 150, borderRadius: 12, marginBottom: 8 }}
      />
      <Text style={{ fontSize: 18, fontWeight: '600' }}>{item.name}</Text>
      <Text style={{ color: '#666', marginVertical: 4 }}>{item.description}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontSize: 16, fontWeight: '500' }}>₹{item.price}</Text>
        <TouchableOpacity
          onPress={onAdd}
          style={{
            backgroundColor: '#ff6347',
            paddingHorizontal: 16,
            paddingVertical: 6,
            borderRadius: 8,
          }}>
          <Text style={{ color: '#fff', fontWeight: '600' }}>Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FoodCard;
