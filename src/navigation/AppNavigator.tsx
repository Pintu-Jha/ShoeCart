import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppSelector } from '../store/hooks';
import RoleSelectScreen from '../screens/auth/RoleSelectScreen';
import AdminNavigator from './AdminNavigator';
import UserNavigator from './UserNavigator';
import { Colors } from '../utils/theme';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const role = useAppSelector((state) => state.auth.role);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.background } }}>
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
