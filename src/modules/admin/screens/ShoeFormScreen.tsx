// ─── modules/admin/screens/ShoeFormScreen.tsx ────────────────────────────────
import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet, ScrollView,
  StatusBar, TouchableOpacity, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { launchImageLibrary } from 'react-native-image-picker';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { addShoe, updateShoe } from '../store/shoesSlice';
import { AdminStackParamList } from '../navigation/AdminNavigator';
import ScreenHeader from '../../../core/components/ScreenHeader';
import SizeChip     from '../../../core/components/SizeChip';
import AppButton    from '../../../core/components/AppButton';
import Icon         from '../../../core/components/Icon';
import { Colors, Radii, Spacing, FontSizes } from '../../../core/theme';

type Props = NativeStackScreenProps<AdminStackParamList, 'ShoeForm'>;
const SIZES = [6, 7, 8, 9, 10, 11, 12];

// ─── Reusable text field (local to this screen) ───────────────────────────────
const Field = ({ label, value, onChangeText, placeholder, keyboardType = 'default', error }: {
  label: string; value: string; onChangeText: (t: string) => void;
  placeholder?: string; keyboardType?: any; error?: string;
}) => (
  <View style={f.wrap}>
    <Text style={f.label}>{label}</Text>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={Colors.textDisabled}
      keyboardType={keyboardType}
      returnKeyType="next"
      style={[f.input, error ? f.inputError : undefined]}
    />
    {!!error && <Text style={f.error}>{error}</Text>}
  </View>
);

const f = StyleSheet.create({
  wrap:  { marginBottom: Spacing.lg },
  label: { fontSize: FontSizes.xs, fontWeight: '800', color: Colors.textMuted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: Spacing.xs },
  input: {
    backgroundColor: Colors.surface, borderWidth: 1.5, borderColor: Colors.border,
    borderRadius: Radii.md, paddingHorizontal: Spacing.md, paddingVertical: 13,
    color: Colors.textPrimary, fontSize: FontSizes.base,
  },
  inputError: { borderColor: Colors.error },
  error: { fontSize: FontSizes.xs, color: Colors.error, marginTop: 4, marginLeft: 2 },
});

// ─── Screen ───────────────────────────────────────────────────────────────────
const ShoeFormScreen = ({ route, navigation }: Props) => {
  const { shoeId }  = route.params;
  const existing    = useAppSelector(s => s.shoes.items.find(s => s.id === shoeId));
  const dispatch    = useAppDispatch();
  const insets      = useSafeAreaInsets();

  const [brand,    setBrand]    = useState(existing?.brand    ?? '');
  const [name,     setName]     = useState(existing?.name     ?? '');
  const [price,    setPrice]    = useState(existing?.price.toString() ?? '');
  const [stock,    setStock]    = useState(existing?.stock?.toString() ?? '10');
  const [sizes,    setSizes]    = useState<number[]>(existing?.sizes ?? []);
  const [imageUri, setImageUri] = useState(existing?.imageUri ?? '');

  const toggle = (size: number) =>
    setSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size].sort((a, b) => a - b));

  const pickImage = async () => {
    const res = await launchImageLibrary({ mediaType: 'photo' });
    if (res.assets?.[0]?.uri) setImageUri(res.assets[0].uri);
  };

  const parsedPrice = parseFloat(price);
  const parsedStock = parseInt(stock, 10);
  const isPriceValid = !isNaN(parsedPrice) && parsedPrice > 0;
  const isStockValid = !isNaN(parsedStock) && parsedStock >= 0;

  const isValid = brand.trim().length > 0 && 
                  name.trim().length > 0 && 
                  isPriceValid && 
                  isStockValid && 
                  sizes.length > 0;

  const save = () => {
    if (!isValid) return;
    const data = { 
      id: existing?.id ?? Date.now().toString(), 
      brand: brand.trim(), 
      name: name.trim(), 
      price: parsedPrice, 
      stock: parsedStock,
      sizes, 
      imageUri 
    };
    dispatch(existing ? updateShoe(data) : addShoe(data));
    navigation.goBack();
  };

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScreenHeader
        title={existing ? 'Edit Shoe' : 'Add New Shoe'}
        paddingTop={insets.top + 8}
        onBack={() => navigation.goBack()}
      />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={[s.form, { paddingBottom: insets.bottom + 40 }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Field label="Brand"       value={brand} onChangeText={setBrand} placeholder="e.g. Nike" error={brand.length > 0 && brand.trim().length === 0 ? 'Brand is required' : ''} />
          <Field label="Model Name"  value={name}  onChangeText={setName}  placeholder="e.g. Air Max 270" error={name.length > 0 && name.trim().length === 0 ? 'Model name is required' : ''} />
          <Field label="Price (₹)"   value={price} onChangeText={setPrice} placeholder="e.g. 15000" keyboardType="decimal-pad" error={price.length > 0 && !isPriceValid ? 'Please enter a valid price > 0' : ''} />
          <Field label="Total Stock" value={stock} onChangeText={setStock} placeholder="e.g. 10" keyboardType="number-pad" error={stock.length > 0 && !isStockValid ? 'Please enter a valid stock amount' : ''} />

          <View style={s.section}>
            <Text style={s.sectionLabel}>Available Sizes</Text>
            <View style={s.sizeGrid}>
              {SIZES.map(size => (
                <SizeChip key={size} size={size} active={sizes.includes(size)} onPress={() => toggle(size)} />
              ))}
            </View>
            {sizes.length === 0 && <Text style={s.warn}>Select at least one size</Text>}
          </View>

          <View style={s.section}>
            <Text style={s.sectionLabel}>Shoe Image</Text>
            <TouchableOpacity onPress={pickImage} activeOpacity={0.8} style={s.imagePicker}>
              <View style={s.imgIcon}>
                <Icon name={imageUri ? 'image' : 'add-photo-alternate'} size={22} color={Colors.primaryLight} />
              </View>
              <Text style={s.imgTxt}>{imageUri ? 'Image selected — tap to change' : 'Tap to pick from gallery'}</Text>
              <Icon name="chevron-right" size={20} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>

          <AppButton label={existing ? 'Save Changes' : 'Add to Inventory'} onPress={save} disabled={!isValid} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const s = StyleSheet.create({
  root:         { flex: 1, backgroundColor: Colors.bg },
  form:         { padding: Spacing.lg },
  section:      { marginBottom: Spacing.xl },
  sectionLabel: { fontSize: FontSizes.xs, fontWeight: '800', color: Colors.textMuted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: Spacing.md },
  sizeGrid:     { flexDirection: 'row', flexWrap: 'wrap' },
  warn:         { fontSize: FontSizes.sm, color: Colors.error, marginTop: 4 },
  imagePicker:  {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.surface, borderWidth: 1.5, borderColor: Colors.border,
    borderRadius: Radii.md, padding: Spacing.md,
  },
  imgIcon: {
    width: 40, height: 40, borderRadius: Radii.full,
    backgroundColor: Colors.primaryMuted,
    alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md,
  },
  imgTxt: { fontSize: FontSizes.md, color: Colors.textMuted, flex: 1 },
});

export default ShoeFormScreen;
