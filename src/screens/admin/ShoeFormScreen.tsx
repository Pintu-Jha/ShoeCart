import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, Chip, Text } from 'react-native-paper';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { addShoe, updateShoe } from '../../store/slices/shoesSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AdminStackParamList } from '../../navigation/AdminNavigator';
import { launchImageLibrary } from 'react-native-image-picker';

type Props = NativeStackScreenProps<AdminStackParamList, 'ShoeForm'>;

const AVAILABLE_SIZES = [6, 7, 8, 9, 10, 11, 12];

const ShoeFormScreen = ({ route, navigation }: Props) => {
  const { shoeId } = route.params;
  const existingShoe = useAppSelector(state => state.shoes.items.find(s => s.id === shoeId));
  const dispatch = useAppDispatch();

  const [brand, setBrand] = useState(existingShoe?.brand || '');
  const [name, setName] = useState(existingShoe?.name || '');
  const [price, setPrice] = useState(existingShoe?.price.toString() || '');
  const [sizes, setSizes] = useState<number[]>(existingShoe?.sizes || []);
  const [imageUri, setImageUri] = useState(existingShoe?.imageUri || '');

  const toggleSize = (size: number) => {
    setSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size].sort((a,b)=>a-b));
  };

  const pickImage = async () => {
    const result = await launchImageLibrary({ mediaType: 'photo' });
    if (result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri || '');
    }
  };

  const handleSave = () => {
    if (!brand || !name || !price || sizes.length === 0) return;
    
    const shoeData = {
      id: existingShoe ? existingShoe.id : Date.now().toString(),
      brand,
      name,
      price: parseFloat(price),
      sizes,
      imageUri,
    };

    if (existingShoe) {
      dispatch(updateShoe(shoeData));
    } else {
      dispatch(addShoe(shoeData));
    }
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <TextInput label="Brand" value={brand} onChangeText={setBrand} style={styles.input} />
      <TextInput label="Name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput label="Price" value={price} onChangeText={setPrice} keyboardType="numeric" style={styles.input} />
      
      <Text style={styles.label}>Sizes</Text>
      <View style={styles.sizesContainer}>
        {AVAILABLE_SIZES.map(size => (
          <Chip 
            key={size} 
            selected={sizes.includes(size)} 
            onPress={() => toggleSize(size)}
            style={styles.chip}
          >
            {size}
          </Chip>
        ))}
      </View>

      <Button mode="outlined" onPress={pickImage} style={styles.input}>
        {imageUri ? 'Change Image' : 'Pick Image'}
      </Button>

      <Button mode="contained" onPress={handleSave} disabled={!brand || !name || !price || sizes.length === 0} style={styles.saveBtn}>
        Save Shoe
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  input: { marginBottom: 12 },
  label: { marginBottom: 8, color: '#666' },
  sizesContainer: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16 },
  chip: { margin: 4 },
  saveBtn: { marginTop: 16, marginBottom: 40 }
});

export default ShoeFormScreen;
