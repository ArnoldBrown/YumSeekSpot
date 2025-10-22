import React from 'react';
import { View, FlatList, Text, Image, StyleSheet } from 'react-native';
import { useHomeViewModel } from '../../viewmodels/HomeViewModel';
import AppButton from '../components/AppButton';
import Header from '../components/Header';
import EmptyView from '../components/EmptyView';

const HomeScreen = () => {
  const { foods, loading, addToCart } = useHomeViewModel();

  if (loading) return <EmptyView message="Loading foods..." />;

  return (
    <View style={styles.container}>
      <Header title="YumSeek" />
      <FlatList
        data={foods}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>₹{item.price}</Text>
            <AppButton title="Add to Cart" onPress={() => addToCart(item)} />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: {
    margin: 12,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#fff',
    elevation: 3,
  },
  image: { width: '100%', height: 150, borderRadius: 8 },
  name: { fontSize: 18, fontWeight: '600', marginVertical: 4 },
  price: { fontSize: 16, color: '#444', marginBottom: 8 },
});

export default HomeScreen;
