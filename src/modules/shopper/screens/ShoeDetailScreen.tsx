// ─── modules/shopper/screens/ShoeDetailScreen.tsx ────────────────────────────
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  Image, StatusBar, TouchableOpacity, Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useCallback } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { useAppSelector, useAppDispatch } from '../../../app/hooks';
import { addToCart } from '../store/cartSlice';
import { UserStackParamList } from '../navigation/UserNavigator';
import SizeChip  from '../../../core/components/SizeChip';
import PricePill from '../../../core/components/PricePill';
import AppButton from '../../../core/components/AppButton';
import Icon      from '../../../core/components/Icon';
import { Colors, Radii, Spacing, FontSizes } from '../../../core/theme';

type Props = NativeStackScreenProps<UserStackParamList, 'ShoeDetail'>;
const { width, height } = Dimensions.get('window');

const ShoeDetailScreen = ({ route, navigation }: Props) => {
  const { shoeId }   = route.params;
  const shoe         = useAppSelector(s => s.shoes.items.find(s => s.id === shoeId));
  const dispatch     = useAppDispatch();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [added, setAdded]               = useState(false);
  const insets = useSafeAreaInsets();

  useFocusEffect(
    useCallback(() => {
      // Reset the added state when returning to this screen
      setAdded(false);

      if (!shoe || shoe.stock <= 0) {
        // If they navigate back here and the item is out of stock (or deleted), kick them back to home
        navigation.popToTop();
      }
    }, [shoe, navigation])
  );

  if (!shoe) {
    return (
      <View style={s.center}>
        <Icon name="error-outline" size={48} color={Colors.textDisabled} />
        <Text style={s.notFound}>Shoe not found</Text>
      </View>
    );
  }

  const handleAdd = () => {
    if (!selectedSize || added) return;
    dispatch(addToCart({ shoeId: shoe.id, size: selectedSize, qty: 1 }));
    setAdded(true);
    setTimeout(() => navigation.navigate('Cart'), 700);
  };

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <TouchableOpacity style={[s.backBtn, { top: insets.top + 8 }]} onPress={() => navigation.goBack()} activeOpacity={0.8}>
        <Icon name="arrow-back" size={22} color={Colors.white} />
      </TouchableOpacity>

      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <View style={[s.hero, { height: height * 0.42 }]}>
          {shoe.imageUri ? (
            <Image source={{ uri: shoe.imageUri }} style={s.heroImg} />
          ) : (
            <LinearGradient colors={['#22223B', '#12122A']} style={s.heroPlaceholder}>
              <Icon name="directions-run" size={100} color={Colors.border} />
            </LinearGradient>
          )}
          <LinearGradient colors={['transparent', Colors.bg]} style={s.heroFade} />
        </View>

        <View style={s.sheet}>
          <Text style={s.brand}>{shoe.brand}</Text>
          <Text style={s.name}>{shoe.name}</Text>
          <View style={{ marginTop: Spacing.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <PricePill price={shoe.price} large />
            <Text style={s.stockBadge}>{shoe.stock} left in stock</Text>
          </View>
          <View style={s.divider} />
          <Text style={s.sectionLabel}>SELECT SIZE</Text>
          <View style={s.sizesWrap}>
            {shoe.sizes.map(size => (
              <SizeChip key={size} size={size} active={selectedSize === size} onPress={() => setSelectedSize(size)} />
            ))}
          </View>
          <AppButton
            label={added ? 'Added to Cart!' : !selectedSize ? 'Select a Size First' : 'Add to Cart'}
            iconName={added ? 'check-circle' : 'add-shopping-cart'}
            onPress={handleAdd}
            disabled={!selectedSize || added}
            style={{ marginTop: Spacing.xl }}
          />
          <View style={{ height: insets.bottom + Spacing.lg }} />
        </View>
      </ScrollView>
    </View>
  );
};

const s = StyleSheet.create({
  root:     { flex: 1, backgroundColor: Colors.bg },
  center:   { flex: 1, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center', gap: Spacing.md },
  notFound: { fontSize: FontSizes.lg, color: Colors.textSecondary },
  backBtn:  { position: 'absolute', left: Spacing.lg, zIndex: 20, width: 40, height: 40, borderRadius: Radii.full, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
  hero:            { width, backgroundColor: '#12122A' },
  heroImg:         { width: '100%', height: '100%', resizeMode: 'cover' },
  heroPlaceholder: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  heroFade:        { position: 'absolute', bottom: 0, left: 0, right: 0, height: 80 },
  sheet:        { backgroundColor: Colors.bg, borderTopLeftRadius: Radii.xxl, borderTopRightRadius: Radii.xxl, marginTop: -Radii.xxl, paddingHorizontal: Spacing.xl, paddingTop: Spacing.xl },
  brand:        { fontSize: FontSizes.xs, fontWeight: '800', color: Colors.primaryLight, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 4 },
  name:         { fontSize: FontSizes.h2, fontWeight: '800', color: Colors.textPrimary, lineHeight: 32, letterSpacing: -0.3 },
  stockBadge:   { fontSize: FontSizes.sm, color: Colors.primaryLight, fontWeight: '700', backgroundColor: 'rgba(92,107,192,0.15)', paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: Radii.sm },
  divider:      { height: 1, backgroundColor: Colors.border, marginVertical: Spacing.xl },
  sectionLabel: { fontSize: FontSizes.xs, fontWeight: '800', color: Colors.textMuted, letterSpacing: 1.5, marginBottom: Spacing.md },
  sizesWrap:    { flexDirection: 'row', flexWrap: 'wrap' },
});

export default ShoeDetailScreen;
