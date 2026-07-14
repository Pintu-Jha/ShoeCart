import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  StatusBar,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from '../../components/Icon';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { addToCart } from '../../store/slices/cartSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserStackParamList } from '../../navigation/UserNavigator';

type Props = NativeStackScreenProps<UserStackParamList, 'ShoeDetail'>;
const { width, height } = Dimensions.get('window');

const ShoeDetailScreen = ({ route, navigation }: Props) => {
  const { shoeId } = route.params;
  const shoe = useAppSelector(state => state.shoes.items.find(s => s.id === shoeId));
  const dispatch = useAppDispatch();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [added, setAdded] = useState(false);
  const insets = useSafeAreaInsets();

  if (!shoe) {
    return (
      <View style={s.center}>
        <Icon name="error-outline" size={48} color="#4B5563" />
        <Text style={s.notFound}>Shoe not found</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize || added) return;
    dispatch(addToCart({ shoeId: shoe.id, size: selectedSize, qty: 1 }));
    setAdded(true);
    setTimeout(() => navigation.navigate('Cart'), 700);
  };

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Back button */}
      <TouchableOpacity style={[s.backBtn, { top: insets.top + 8 }]} onPress={() => navigation.goBack()} activeOpacity={0.8}>
        <Icon name="arrow-back" size={22} color="#fff" />
      </TouchableOpacity>

      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={[s.hero, { height: height * 0.42 }]}>
          {shoe.imageUri ? (
            <Image source={{ uri: shoe.imageUri }} style={s.heroImg} />
          ) : (
            <LinearGradient colors={['#22223B', '#12122A']} style={s.heroPlaceholder}>
              <Icon name="directions-run" size={100} color="#2D2D4E" />
            </LinearGradient>
          )}
          <LinearGradient colors={['transparent', '#0F0F1A']} style={s.heroFade} />
        </View>

        {/* Content */}
        <View style={s.sheet}>
          <Text style={s.brand}>{shoe.brand}</Text>
          <Text style={s.name}>{shoe.name}</Text>

          <View style={s.priceRow}>
            <View style={s.pricePill}>
              <Text style={s.priceText}>${shoe.price}</Text>
            </View>
          </View>

          <View style={s.divider} />
          <Text style={s.sectionLabel}>SELECT SIZE</Text>

          <View style={s.sizesWrap}>
            {shoe.sizes.map(size => {
              const active = selectedSize === size;
              return (
                <TouchableOpacity key={size} onPress={() => setSelectedSize(size)} activeOpacity={0.75}>
                  <View style={[s.sizeBox, active && s.sizeBoxActive]}>
                    <Text style={[s.sizeTxt, active && s.sizeTxtActive]}>{size}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* CTA */}
          <TouchableOpacity onPress={handleAddToCart} disabled={!selectedSize || added} activeOpacity={0.85} style={{ marginTop: 28 }}>
            <View style={[s.cta, (!selectedSize || added) && s.ctaDisabled]}>
              {added ? (
                <View style={s.ctaRow}>
                  <Icon name="check-circle" size={20} color="#fff" />
                  <Text style={s.ctaTxt}>  Added to Cart!</Text>
                </View>
              ) : !selectedSize ? (
                <Text style={s.ctaTxtDisabled}>Select a Size First</Text>
              ) : (
                <View style={s.ctaRow}>
                  <Icon name="add-shopping-cart" size={20} color="#fff" />
                  <Text style={s.ctaTxt}>  Add to Cart</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>

          <View style={{ height: insets.bottom + 16 }} />
        </View>
      </ScrollView>
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  center: { flex: 1, backgroundColor: '#0F0F1A', alignItems: 'center', justifyContent: 'center', gap: 12 },
  notFound: { fontSize: 16, color: '#9CA3AF' },
  backBtn: { position: 'absolute', left: 16, zIndex: 20, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center' },
  hero: { width, backgroundColor: '#12122A' },
  heroImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  heroPlaceholder: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  heroFade: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 80 },
  sheet: { backgroundColor: '#0F0F1A', borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -28, paddingHorizontal: 20, paddingTop: 24 },
  brand: { fontSize: 11, fontWeight: '800', color: '#A78BFA', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 4 },
  name: { fontSize: 26, fontWeight: '800', color: '#F9FAFB', lineHeight: 32, letterSpacing: -0.3 },
  priceRow: { marginTop: 14 },
  pricePill: { alignSelf: 'flex-start', backgroundColor: '#7C3AED', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 6 },
  priceText: { fontSize: 20, fontWeight: '800', color: '#fff' },
  divider: { height: 1, backgroundColor: '#2D2D4E', marginVertical: 20 },
  sectionLabel: { fontSize: 11, fontWeight: '800', color: '#6B7280', letterSpacing: 1.5, marginBottom: 14 },
  sizesWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  sizeBox: { width: 54, height: 54, borderRadius: 12, borderWidth: 1.5, borderColor: '#2D2D4E', backgroundColor: '#1E1E35', alignItems: 'center', justifyContent: 'center', marginRight: 10, marginBottom: 10 },
  sizeBoxActive: { backgroundColor: '#7C3AED', borderColor: '#7C3AED', shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 10, elevation: 8 },
  sizeTxt: { fontSize: 15, fontWeight: '600', color: '#9CA3AF' },
  sizeTxtActive: { color: '#fff', fontWeight: '800' },
  cta: { backgroundColor: '#7C3AED', borderRadius: 16, paddingVertical: 18, alignItems: 'center', shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.45, shadowRadius: 14, elevation: 10 },
  ctaDisabled: { backgroundColor: '#22223B', shadowOpacity: 0, elevation: 0 },
  ctaRow: { flexDirection: 'row', alignItems: 'center' },
  ctaTxt: { fontSize: 17, fontWeight: '700', color: '#fff' },
  ctaTxtDisabled: { fontSize: 17, fontWeight: '600', color: '#6B7280' },
});

export default ShoeDetailScreen;
