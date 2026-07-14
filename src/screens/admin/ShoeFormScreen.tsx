import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TextInput as RNTextInput,
  Text as RNText,
} from 'react-native';
import { Text } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { launchImageLibrary } from 'react-native-image-picker';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { addShoe, updateShoe } from '../../store/slices/shoesSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AdminStackParamList } from '../../navigation/AdminNavigator';
import { Colors, Spacing, Radius, FontSizes, Shadows } from '../../utils/theme';

type Props = NativeStackScreenProps<AdminStackParamList, 'ShoeForm'>;
const AVAILABLE_SIZES = [6, 7, 8, 9, 10, 11, 12];

const FormField = ({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  keyboardType?: any;
}) => (
  <View style={fieldStyles.container}>
    <RNText style={fieldStyles.label}>{label}</RNText>
    <RNTextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder || label}
      placeholderTextColor={Colors.textMuted}
      keyboardType={keyboardType}
      style={fieldStyles.input}
    />
  </View>
);

const fieldStyles = StyleSheet.create({
  container: { marginBottom: Spacing.md },
  label: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  input: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
    color: Colors.textPrimary,
    fontSize: FontSizes.md,
  },
});

const ShoeFormScreen = ({ route, navigation }: Props) => {
  const { shoeId } = route.params;
  const existingShoe = useAppSelector(state =>
    state.shoes.items.find(s => s.id === shoeId)
  );
  const dispatch = useAppDispatch();

  const [brand, setBrand] = useState(existingShoe?.brand || '');
  const [name, setName] = useState(existingShoe?.name || '');
  const [price, setPrice] = useState(existingShoe?.price.toString() || '');
  const [sizes, setSizes] = useState<number[]>(existingShoe?.sizes || []);
  const [imageUri, setImageUri] = useState(existingShoe?.imageUri || '');

  const toggleSize = (size: number) => {
    setSizes(prev =>
      prev.includes(size)
        ? prev.filter(s => s !== size)
        : [...prev, size].sort((a, b) => a - b)
    );
  };

  const pickImage = async () => {
    const result = await launchImageLibrary({ mediaType: 'photo' });
    if (result.assets?.[0]?.uri) {
      setImageUri(result.assets[0].uri);
    }
  };

  const isValid = brand.trim() && name.trim() && price.trim() && sizes.length > 0;

  const handleSave = () => {
    if (!isValid) return;
    const shoeData = {
      id: existingShoe ? existingShoe.id : Date.now().toString(),
      brand: brand.trim(),
      name: name.trim(),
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
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

      {/* Header */}
      <LinearGradient colors={[Colors.background, Colors.surface]} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{existingShoe ? 'Edit Shoe' : 'Add Shoe'}</Text>
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.form}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Form fields */}
          <FormField label="Brand" value={brand} onChangeText={setBrand} placeholder="e.g. Nike" />
          <FormField label="Model Name" value={name} onChangeText={setName} placeholder="e.g. Air Max 270" />
          <FormField label="Price (USD)" value={price} onChangeText={setPrice} placeholder="e.g. 150" keyboardType="numeric" />

          {/* Size selector */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Available Sizes</Text>
            <View style={styles.sizesGrid}>
              {AVAILABLE_SIZES.map(size => {
                const selected = sizes.includes(size);
                return (
                  <TouchableOpacity
                    key={size}
                    onPress={() => toggleSize(size)}
                    activeOpacity={0.7}
                  >
                    {selected ? (
                      <LinearGradient
                        colors={[Colors.primary, Colors.primaryDark]}
                        style={styles.sizeChipSelected}
                      >
                        <Text style={styles.sizeTextSelected}>{size}</Text>
                      </LinearGradient>
                    ) : (
                      <View style={styles.sizeChip}>
                        <Text style={styles.sizeText}>{size}</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
            {sizes.length === 0 && (
              <Text style={styles.sizeWarning}>⚠ Select at least one size</Text>
            )}
          </View>

          {/* Image picker */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Shoe Image</Text>
            <TouchableOpacity onPress={pickImage} activeOpacity={0.8} style={styles.imagePicker}>
              <Text style={styles.imagePickerIcon}>{imageUri ? '🖼' : '📸'}</Text>
              <Text style={styles.imagePickerText}>
                {imageUri ? 'Image selected — tap to change' : 'Tap to pick from gallery'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Save button */}
          <TouchableOpacity
            onPress={handleSave}
            disabled={!isValid}
            activeOpacity={0.85}
            style={styles.saveWrapper}
          >
            <LinearGradient
              colors={isValid ? [Colors.primary, Colors.primaryDark] : [Colors.surfaceElevated, Colors.surfaceElevated]}
              style={styles.saveBtn}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={[styles.saveBtnText, !isValid && styles.saveBtnDisabledText]}>
                {existingShoe ? 'Save Changes' : 'Add to Inventory'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingTop: StatusBar.currentHeight || 44,
    paddingBottom: Spacing.md,
    paddingHorizontal: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center', justifyContent: 'center',
  },
  backBtnText: { fontSize: 20, color: Colors.textPrimary, fontWeight: '700' },
  headerTitle: { fontSize: FontSizes.xl, fontWeight: '800', color: Colors.textPrimary },
  // Form
  form: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  section: { marginBottom: Spacing.md },
  sectionLabel: {
    fontSize: FontSizes.sm, fontWeight: '700',
    color: Colors.textSecondary, textTransform: 'uppercase',
    letterSpacing: 0.8, marginBottom: Spacing.sm,
  },
  // Sizes
  sizesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  sizeChip: {
    width: 54, height: 54, borderRadius: Radius.md,
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1.5, borderColor: Colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  sizeChipSelected: {
    width: 54, height: 54, borderRadius: Radius.md,
    alignItems: 'center', justifyContent: 'center',
    ...Shadows.glow,
  },
  sizeText: { fontSize: FontSizes.md, fontWeight: '600', color: Colors.textSecondary },
  sizeTextSelected: { fontSize: FontSizes.md, fontWeight: '700', color: Colors.white },
  sizeWarning: { fontSize: FontSizes.xs, color: Colors.error, marginTop: Spacing.xs },
  // Image picker
  imagePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  imagePickerIcon: { fontSize: 28 },
  imagePickerText: { fontSize: FontSizes.md, color: Colors.textSecondary, flex: 1 },
  // Save
  saveWrapper: { marginTop: Spacing.lg, ...Shadows.glow },
  saveBtn: { borderRadius: Radius.lg, paddingVertical: 18, alignItems: 'center' },
  saveBtnText: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.white },
  saveBtnDisabledText: { color: Colors.textMuted },
});

export default ShoeFormScreen;
