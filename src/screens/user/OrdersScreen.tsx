import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card } from 'react-native-paper';
import { useAppSelector } from '../../store/hooks';

const OrdersScreen = () => {
  const orders = useAppSelector(state => state.orders.items);
  const shoes = useAppSelector(state => state.shoes.items);

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Title title={`Order #${item.id.slice(-6)}`} subtitle={new Date(item.date).toLocaleDateString()} />
            <Card.Content>
              {item.items.map(cartItem => {
                const shoe = shoes.find(s => s.id === cartItem.shoeId);
                return (
                  <Text key={`${cartItem.shoeId}-${cartItem.size}`}>
                    {shoe?.name || 'Unknown'} (Size: {cartItem.size}) x {cartItem.qty}
                  </Text>
                );
              })}
              <Text style={styles.total}>Total: ${item.total.toFixed(2)}</Text>
            </Card.Content>
          </Card>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No past orders</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { margin: 8 },
  total: { marginTop: 8, fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 40, color: '#666' }
});

export default OrdersScreen;
