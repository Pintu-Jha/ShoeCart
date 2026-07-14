import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Text, Card, Button, IconButton } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { deleteShoe } from '../../store/slices/shoesSlice';
import { setRole } from '../../store/slices/authSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AdminStackParamList } from '../../navigation/AdminNavigator';

type Props = NativeStackScreenProps<AdminStackParamList, 'ShoeList'>;

const ShoeListScreen = ({ navigation }: Props) => {
  const shoes = useAppSelector(state => state.shoes.items);
  const dispatch = useAppDispatch();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button mode="outlined" onPress={() => dispatch(setRole(null))}>Logout</Button>
        <Button mode="contained" onPress={() => navigation.navigate('ShoeForm', {})}>Add Shoe</Button>
      </View>
      <FlatList
        data={shoes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Title title={`${item.brand} ${item.name}`} subtitle={`$${item.price}`} />
            <Card.Actions>
              <IconButton icon="pencil" onPress={() => navigation.navigate('ShoeForm', { shoeId: item.id })} />
              <IconButton icon="delete" iconColor="red" onPress={() => dispatch(deleteShoe(item.id))} />
            </Card.Actions>
          </Card>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No shoes in inventory.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  card: { marginBottom: 12 },
  empty: { textAlign: 'center', marginTop: 40, color: '#666' }
});

export default ShoeListScreen;
