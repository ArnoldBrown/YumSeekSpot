// src/views/components/CartItemCard.tsx
import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Food } from '../../models/Food';

interface Props {
  item: Food & { quantity: number };
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

const CartItemCard = ({ item, onIncrease, onDecrease, onRemove }: Props) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 10,
        padding: 10,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 3,
      }}>
      <Image
        source={{ uri: item.image }}
        style={{ width: 70, height: 70, borderRadius: 8, marginRight: 12 }}
      />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '600' }}>{item.name}</Text>
        <Text style={{ color: '#666' }}>₹{item.price}</Text>
        <View style={{ flexDirection: 'row', marginTop: 8, alignItems: 'center' }}>
          <TouchableOpacity
            onPress={onDecrease}
            style={{
              backgroundColor: '#ddd',
              width: 28,
              height: 28,
              borderRadius: 14,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text style={{ fontSize: 18 }}>-</Text>
          </TouchableOpacity>
          <Text style={{ marginHorizontal: 10, fontSize: 16 }}>{item.quantity}</Text>
          <TouchableOpacity
            onPress={onIncrease}
            style={{
              backgroundColor: '#ff6347',
              width: 28,
              height: 28,
              borderRadius: 14,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text style={{ fontSize: 18, color: '#fff' }}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity onPress={onRemove}>
        <Text style={{ color: '#ff6347', fontWeight: '600', marginLeft: 8 }}>Remove</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CartItemCard;
