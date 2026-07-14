import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Text, Button, Chip } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { addToCart } from '../../store/slices/cartSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserStackParamList } from '../../navigation/UserNavigator';

type Props = NativeStackScreenProps<UserStackParamList, 'ShoeDetail'>;

const ShoeDetailScreen = ({ route, navigation }: Props) => {
  const { shoeId } = route.params;
  const shoe = useAppSelector(state => state.shoes.items.find(s => s.id === shoeId));
  const dispatch = useAppDispatch();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  if (!shoe) return <Text>Shoe not found</Text>;

  const handleAddToCart = () => {
    if (selectedSize) {
      dispatch(addToCart({ shoeId: shoe.id, size: selectedSize, qty: 1 }));
      navigation.navigate('Cart');
    }
  };

  return (
    <ScrollView style={styles.container}>
      {shoe.imageUri && <Image source={{ uri: shoe.imageUri }} style={styles.image} />}
      <View style={styles.content}>
        <Text variant="headlineMedium">{shoe.brand} {shoe.name}</Text>
        <Text variant="titleLarge" style={styles.price}>${shoe.price}</Text>
        
        <Text variant="titleMedium" style={styles.sectionTitle}>Select Size</Text>
        <View style={styles.sizesContainer}>
          {shoe.sizes.map(size => (
            <Chip 
              key={size} 
              selected={selectedSize === size} 
              onPress={() => setSelectedSize(size)}
              style={styles.chip}
            >
              {size}
            </Chip>
          ))}
        </View>

        <Button 
          mode="contained" 
          onPress={handleAddToCart} 
          disabled={!selectedSize}
          style={styles.addButton}
        >
          Add to Cart
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 300, resizeMode: 'cover' },
  content: { padding: 16 },
  price: { color: '#007AFF', marginVertical: 8 },
  sectionTitle: { marginTop: 16, marginBottom: 8 },
  sizesContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { margin: 4 },
  addButton: { marginTop: 24 }
});

export default ShoeDetailScreen;
