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
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ShoeCatalog" component={ShoeCatalogScreen} />
      <Stack.Screen name="ShoeDetail" component={ShoeDetailScreen} />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="Orders" component={OrdersScreen} />
    </Stack.Navigator>
  );
};

export default UserNavigator;
