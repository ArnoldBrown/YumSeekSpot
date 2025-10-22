// src/views/components/Header.tsx
import React from 'react';
import { View, Text } from 'react-native';

const Header = ({ title }: { title: string }) => (
  <View style={{ paddingVertical: 16 }}>
    <Text style={{ fontSize: 24, fontWeight: '700' }}>{title}</Text>
  </View>
);

export default Header;
