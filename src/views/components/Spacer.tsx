// src/views/components/Spacer.tsx
import React from 'react';
import { View } from 'react-native';

const Spacer = ({ height = 16 }: { height?: number }) => <View style={{ height }} />;

export default Spacer;
