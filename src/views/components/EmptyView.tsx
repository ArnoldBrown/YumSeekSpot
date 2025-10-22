import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const EmptyView = ({ message }: { message: string }) => (
  <View style={styles.container}>
    <Text style={styles.text}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 16, color: '#777' },
});

export default EmptyView;
