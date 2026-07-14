import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ShoeListScreen from '../screens/admin/ShoeListScreen';
import ShoeFormScreen from '../screens/admin/ShoeFormScreen';

export type AdminStackParamList = {
  ShoeList: undefined;
  ShoeForm: { shoeId?: string };
};

const Stack = createNativeStackNavigator<AdminStackParamList>();

const AdminNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ShoeList" component={ShoeListScreen} options={{ title: 'Admin - Inventory' }} />
      <Stack.Screen name="ShoeForm" component={ShoeFormScreen} options={{ title: 'Shoe Details' }} />
    </Stack.Navigator>
  );
};

export default AdminNavigator;
