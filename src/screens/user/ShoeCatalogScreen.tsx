import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, Appbar } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserStackParamList } from '../../navigation/UserNavigator';
import { setRole } from '../../store/slices/authSlice';

type Props = NativeStackScreenProps<UserStackParamList, 'ShoeCatalog'>;

const ShoeCatalogScreen = ({ navigation }: Props) => {
  const shoes = useAppSelector(state => state.shoes.items);
  const cartItemsCount = useAppSelector(state => state.cart.items.reduce((acc, item) => acc + item.qty, 0));
  const dispatch = useAppDispatch();

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Action icon="logout" onPress={() => dispatch(setRole(null))} />
        <Appbar.Content title="Catalog" />
        <Appbar.Action icon="history" onPress={() => navigation.navigate('Orders')} />
        <Appbar.Action icon="cart" onPress={() => navigation.navigate('Cart')} />
      </Appbar.Header>
      
      <FlatList
        data={shoes}
        numColumns={2}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card} onPress={() => navigation.navigate('ShoeDetail', { shoeId: item.id })}>
            {item.imageUri && <Card.Cover source={{ uri: item.imageUri }} />}
            <Card.Title title={item.name} subtitle={`${item.brand} - $${item.price}`} />
          </Card>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { flex: 1, margin: 8 },
});

export default ShoeCatalogScreen;
