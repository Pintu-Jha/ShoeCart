// ─── modules/shopper/navigation/UserNavigator.tsx ─────────────────────────────
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ShoeCatalogScreen from '../screens/ShoeCatalogScreen';
import ShoeDetailScreen  from '../screens/ShoeDetailScreen';
import CartScreen        from '../screens/CartScreen';
import OrdersScreen      from '../screens/OrdersScreen';

export type UserStackParamList = {
  ShoeCatalog: undefined;
  ShoeDetail: { shoeId: string };
  Cart: undefined;
  Orders: undefined;
};

const Stack = createNativeStackNavigator<UserStackParamList>();

const UserNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ShoeCatalog" component={ShoeCatalogScreen} />
    <Stack.Screen name="ShoeDetail"  component={ShoeDetailScreen} />
    <Stack.Screen name="Cart"        component={CartScreen} />
    <Stack.Screen name="Orders"      component={OrdersScreen} />
  </Stack.Navigator>
);

export default UserNavigator;
