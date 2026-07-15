// ─── src/app/AppNavigator.tsx ─────────────────────────────────────────────────
// Root navigator. Reads role from auth state and routes to the correct module.
// To add a new role: import its Navigator and add a Stack.Screen branch here.

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppSelector } from './hooks';
import RoleSelectScreen  from '../modules/auth/screens/RoleSelectScreen';
import AdminNavigator    from '../modules/admin/navigation/AdminNavigator';
import UserNavigator     from '../modules/shopper/navigation/UserNavigator';
import { Colors } from '../core/theme';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const role = useAppSelector((state) => state.auth.role);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.bg } }}
      >
        {!role ? (
          <Stack.Screen name="RoleSelect" component={RoleSelectScreen} />
        ) : role === 'Admin' ? (
          <Stack.Screen name="Admin" component={AdminNavigator} />
        ) : (
          <Stack.Screen name="User" component={UserNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
