import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from '../../components/Icon';
import { launchImageLibrary } from 'react-native-image-picker';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { addShoe, updateShoe } from '../../store/slices/shoesSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AdminStackParamList } from '../../navigation/AdminNavigator';

type Props = NativeStackScreenProps<AdminStackParamList, 'ShoeForm'>;
const SIZES = [6, 7, 8, 9, 10, 11, 12];

// ─── Field ────────────────────────────────────────────────────────────────────
const Field = ({
  label, value, onChangeText, placeholder, keyboardType = 'default',
}: {
  label: string; value: string; onChangeText: (t: string) => void;
  placeholder?: string; keyboardType?: any;
}) => (
  <View style={f.wrap}>
    <Text style={f.label}>{label}</Text>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor="#4B5563"
      keyboardType={keyboardType}
      style={f.input}
      returnKeyType="next"
    />
  </View>
);

const f = StyleSheet.create({
  wrap: { marginBottom: 16 },
  label: { fontSize: 11, fontWeight: '800', color: '#6B7280', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 },
  input: { backgroundColor: '#1E1E35', borderWidth: 1.5, borderColor: '#2D2D4E', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13, color: '#F9FAFB', fontSize: 15 },
});

// ─── Screen ───────────────────────────────────────────────────────────────────
const ShoeFormScreen = ({ route, navigation }: Props) => {
  const { shoeId } = route.params;
  const existing = useAppSelector(state => state.shoes.items.find(s => s.id === shoeId));
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();

  const [brand, setBrand] = useState(existing?.brand ?? '');
  const [name, setName] = useState(existing?.name ?? '');
  const [price, setPrice] = useState(existing?.price.toString() ?? '');
  const [sizes, setSizes] = useState<number[]>(existing?.sizes ?? []);
  const [imageUri, setImageUri] = useState(existing?.imageUri ?? '');

  const toggle = (size: number) =>
    setSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size].sort((a, b) => a - b));

  const pickImage = async () => {
    const res = await launchImageLibrary({ mediaType: 'photo' });
    if (res.assets?.[0]?.uri) setImageUri(res.assets[0].uri);
  };

  const valid = brand.trim() && name.trim() && price.trim() && sizes.length > 0;

  const save = () => {
    if (!valid) return;
    const data = { id: existing?.id ?? Date.now().toString(), brand: brand.trim(), name: name.trim(), price: parseFloat(price), sizes, imageUri };
    dispatch(existing ? updateShoe(data) : addShoe(data));
    navigation.goBack();
  };

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Header */}
      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
          <Icon name="arrow-back" size={22} color="#F9FAFB" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>{existing ? 'Edit Shoe' : 'Add New Shoe'}</Text>
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={[s.form, { paddingBottom: insets.bottom + 40 }]} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <Field label="Brand" value={brand} onChangeText={setBrand} placeholder="e.g. Nike" />
          <Field label="Model Name" value={name} onChangeText={setName} placeholder="e.g. Air Max 270" />
          <Field label="Price (USD)" value={price} onChangeText={setPrice} placeholder="e.g. 150" keyboardType="decimal-pad" />

          {/* Sizes */}
          <View style={s.section}>
            <Text style={s.sectionLabel}>Available Sizes</Text>
            <View style={s.sizesGrid}>
              {SIZES.map(size => {
                const active = sizes.includes(size);
                return (
                  <TouchableOpacity key={size} onPress={() => toggle(size)} activeOpacity={0.75}>
                    <View style={[s.sizeBox, active && s.sizeBoxActive]}>
                      <Text style={[s.sizeTxt, active && s.sizeTxtActive]}>{size}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
            {sizes.length === 0 && <Text style={s.sizeWarn}>Select at least one size</Text>}
          </View>

          {/* Image picker */}
          <View style={s.section}>
            <Text style={s.sectionLabel}>Shoe Image</Text>
            <TouchableOpacity onPress={pickImage} activeOpacity={0.8} style={s.imagePicker}>
              <View style={s.imagePickerIcon}>
                <Icon name={imageUri ? 'image' : 'add-photo-alternate'} size={24} color="#A78BFA" />
              </View>
              <Text style={s.imagePickerTxt}>
                {imageUri ? 'Image selected — tap to change' : 'Tap to pick from gallery'}
              </Text>
              <Icon name="chevron-right" size={20} color="#4B5563" />
            </TouchableOpacity>
          </View>

          {/* Save */}
          <TouchableOpacity onPress={save} disabled={!valid} activeOpacity={0.85} style={[s.saveBtn, !valid && s.saveBtnDisabled]}>
            <Text style={[s.saveTxt, !valid && s.saveTxtDisabled]}>
              {existing ? 'Save Changes' : 'Add to Inventory'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#2D2D4E', backgroundColor: '#0F0F1A' },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#22223B', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#F9FAFB' },
  form: { padding: 16 },
  section: { marginBottom: 20 },
  sectionLabel: { fontSize: 11, fontWeight: '800', color: '#6B7280', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 },
  sizesGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  sizeBox: { width: 52, height: 52, borderRadius: 12, borderWidth: 1.5, borderColor: '#2D2D4E', backgroundColor: '#1E1E35', alignItems: 'center', justifyContent: 'center', marginRight: 10, marginBottom: 10 },
  sizeBoxActive: { backgroundColor: '#7C3AED', borderColor: '#7C3AED', shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.45, shadowRadius: 10, elevation: 8 },
  sizeTxt: { fontSize: 14, fontWeight: '600', color: '#6B7280' },
  sizeTxtActive: { color: '#fff', fontWeight: '800' },
  sizeWarn: { fontSize: 12, color: '#EF4444', marginTop: 4 },
  imagePicker: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1E35', borderWidth: 1.5, borderColor: '#2D2D4E', borderRadius: 12, padding: 14 },
  imagePickerIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(124,58,237,0.15)', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  imagePickerTxt: { fontSize: 14, color: '#6B7280', flex: 1 },
  saveBtn: { backgroundColor: '#7C3AED', borderRadius: 16, paddingVertical: 18, alignItems: 'center', marginTop: 8, shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.45, shadowRadius: 12, elevation: 10 },
  saveBtnDisabled: { backgroundColor: '#22223B', shadowOpacity: 0, elevation: 0 },
  saveTxt: { fontSize: 16, fontWeight: '700', color: '#fff' },
  saveTxtDisabled: { color: '#4B5563' },
});

export default ShoeFormScreen;
