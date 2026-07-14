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
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ShoeList" component={ShoeListScreen} />
      <Stack.Screen name="ShoeForm" component={ShoeFormScreen} />
    </Stack.Navigator>
  );
};

export default AdminNavigator;
