import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Button, Card, IconButton } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { removeFromCart, updateCartItemQty, clearCart } from '../../store/slices/cartSlice';
import { placeOrder } from '../../store/slices/ordersSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserStackParamList } from '../../navigation/UserNavigator';

type Props = NativeStackScreenProps<UserStackParamList, 'Cart'>;

const CartScreen = ({ navigation }: Props) => {
  const cartItems = useAppSelector(state => state.cart.items);
  const shoes = useAppSelector(state => state.shoes.items);
  const dispatch = useAppDispatch();

  const total = cartItems.reduce((acc, item) => {
    const shoe = shoes.find(s => s.id === item.shoeId);
    return acc + (shoe?.price || 0) * item.qty;
  }, 0);

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      dispatch(placeOrder({
        id: Date.now().toString(),
        items: cartItems,
        total,
        date: new Date().toISOString()
      }));
      dispatch(clearCart());
      navigation.navigate('Orders');
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={item => `${item.shoeId}-${item.size}`}
        renderItem={({ item }) => {
          const shoe = shoes.find(s => s.id === item.shoeId);
          if (!shoe) return null;
          return (
            <Card style={styles.card}>
              <Card.Title title={`${shoe.name} (Size: ${item.size})`} subtitle={`$${shoe.price} x ${item.qty}`} />
              <Card.Actions>
                <IconButton icon="minus" onPress={() => item.qty > 1 && dispatch(updateCartItemQty({ ...item, qty: item.qty - 1 }))} />
                <Text>{item.qty}</Text>
                <IconButton icon="plus" onPress={() => dispatch(updateCartItemQty({ ...item, qty: item.qty + 1 }))} />
                <Button onPress={() => dispatch(removeFromCart({ shoeId: item.shoeId, size: item.size }))}>Remove</Button>
              </Card.Actions>
            </Card>
          );
        }}
        ListEmptyComponent={<Text style={styles.empty}>Cart is empty</Text>}
      />
      <View style={styles.footer}>
        <Text variant="titleLarge">Total: ${total.toFixed(2)}</Text>
        <Button mode="contained" onPress={handleCheckout} disabled={cartItems.length === 0}>
          Checkout
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { margin: 8 },
  empty: { textAlign: 'center', marginTop: 40, color: '#666' },
  footer: { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#e0e0e0', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }
});

export default CartScreen;
