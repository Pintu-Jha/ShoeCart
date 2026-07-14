import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useAppDispatch } from '../../store/hooks';
import { setRole } from '../../store/slices/authSlice';

const RoleSelectScreen = () => {
  const dispatch = useAppDispatch();

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>Select Role</Text>
      <Text variant="bodyMedium" style={styles.subtitle}>(Auth is mocked for this assignment)</Text>
      
      <Button 
        mode="contained" 
        onPress={() => dispatch(setRole('Admin'))}
        style={styles.button}
      >
        Login as Admin
      </Button>
      
      <Button 
        mode="outlined" 
        onPress={() => dispatch(setRole('User'))}
        style={styles.button}
      >
        Login as User
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 32,
    color: '#666',
  },
  button: {
    marginVertical: 8,
    paddingVertical: 8,
  },
});

export default RoleSelectScreen;
