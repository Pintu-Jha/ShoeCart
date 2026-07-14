import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ShoeCatalogScreen from '../screens/user/ShoeCatalogScreen';
import ShoeDetailScreen from '../screens/user/ShoeDetailScreen';
import CartScreen from '../screens/user/CartScreen';
import OrdersScreen from '../screens/user/OrdersScreen';

export type UserStackParamList = {
  ShoeCatalog: undefined;
  ShoeDetail: { shoeId: string };
  Cart: undefined;
  Orders: undefined;
};

const Stack = createNativeStackNavigator<UserStackParamList>();

const UserNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ShoeCatalog" component={ShoeCatalogScreen} options={{ title: 'Catalog' }} />
      <Stack.Screen name="ShoeDetail" component={ShoeDetailScreen} options={{ title: 'Shoe Details' }} />
      <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Your Cart' }} />
      <Stack.Screen name="Orders" component={OrdersScreen} options={{ title: 'Your Orders' }} />
    </Stack.Navigator>
  );
};

export default UserNavigator;
