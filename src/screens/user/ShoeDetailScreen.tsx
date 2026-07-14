import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  StatusBar,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Text } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { addToCart } from '../../store/slices/cartSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserStackParamList } from '../../navigation/UserNavigator';
import { Colors, Spacing, Radius, FontSizes, Shadows } from '../../utils/theme';

type Props = NativeStackScreenProps<UserStackParamList, 'ShoeDetail'>;
const { width, height } = Dimensions.get('window');

const ShoeDetailScreen = ({ route, navigation }: Props) => {
  const { shoeId } = route.params;
  const shoe = useAppSelector(state => state.shoes.items.find(s => s.id === shoeId));
  const dispatch = useAppDispatch();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [added, setAdded] = useState(false);

  if (!shoe) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Shoe not found 😕</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    if (selectedSize) {
      dispatch(addToCart({ shoeId: shoe.id, size: selectedSize, qty: 1 }));
      setAdded(true);
      setTimeout(() => {
        navigation.navigate('Cart');
      }, 600);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Back button overlay */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <View style={styles.backBtnInner}>
          <Text style={styles.backBtnText}>←</Text>
        </View>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        {/* Hero image area */}
        <View style={styles.heroContainer}>
          {shoe.imageUri ? (
            <Image source={{ uri: shoe.imageUri }} style={styles.heroImage} />
          ) : (
            <LinearGradient
              colors={[Colors.surfaceElevated, Colors.surface, Colors.background]}
              style={styles.heroPlaceholder}
            >
              <Text style={styles.heroEmoji}>👟</Text>
            </LinearGradient>
          )}
          {/* Gradient overlay fading to background */}
          <LinearGradient
            colors={['transparent', Colors.background]}
            style={styles.heroGradient}
          />
        </View>

        {/* Content */}
        <View style={styles.contentSheet}>
          {/* Brand + Name */}
          <Text style={styles.brand}>{shoe.brand}</Text>
          <Text style={styles.name}>{shoe.name}</Text>

          {/* Price pill */}
          <View style={styles.priceRow}>
            <LinearGradient
              colors={[Colors.primary, Colors.primaryDark]}
              style={styles.pricePill}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.priceText}>${shoe.price}</Text>
            </LinearGradient>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Size selector */}
          <Text style={styles.sectionLabel}>Choose Your Size</Text>
          <View style={styles.sizesGrid}>
            {shoe.sizes.map(size => {
              const isSelected = selectedSize === size;
              return (
                <TouchableOpacity
                  key={size}
                  onPress={() => setSelectedSize(size)}
                  activeOpacity={0.7}
                  style={styles.sizeWrapper}
                >
                  {isSelected ? (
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

          {/* CTA */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleAddToCart}
            disabled={!selectedSize || added}
            style={styles.ctaWrapper}
          >
            <LinearGradient
              colors={!selectedSize ? [Colors.surfaceElevated, Colors.surfaceElevated] : [Colors.primary, Colors.primaryDark]}
              style={styles.cta}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={[styles.ctaText, !selectedSize && styles.ctaTextDisabled]}>
                {added ? '✓ Added to Cart!' : !selectedSize ? 'Select a Size First' : '🛒  Add to Cart'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  notFound: { flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center' },
  notFoundText: { color: Colors.textSecondary, fontSize: FontSizes.lg },
  // Back button
  backBtn: { position: 'absolute', top: (StatusBar.currentHeight || 44) + 8, left: Spacing.lg, zIndex: 10 },
  backBtnInner: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center', justifyContent: 'center',
  },
  backBtnText: { fontSize: FontSizes.xl, color: Colors.white, fontWeight: '700' },
  // Hero
  heroContainer: { width, height: height * 0.45 },
  heroImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  heroPlaceholder: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  heroEmoji: { fontSize: 110 },
  heroGradient: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 100 },
  // Content sheet
  contentSheet: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    marginTop: -Radius.xl,
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  brand: {
    fontSize: FontSizes.sm,
    fontWeight: '800',
    color: Colors.primaryLight,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  name: {
    fontSize: FontSizes.xxl,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 34,
  },
  priceRow: { marginTop: Spacing.md },
  pricePill: {
    alignSelf: 'flex-start',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    ...Shadows.glow,
  },
  priceText: { fontSize: FontSizes.xl, fontWeight: '800', color: Colors.white },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: Spacing.lg },
  sectionLabel: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: Spacing.md,
  },
  // Size selector
  sizesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.xl },
  sizeWrapper: {},
  sizeChip: {
    width: 56, height: 56, borderRadius: Radius.md,
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1.5, borderColor: Colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  sizeChipSelected: {
    width: 56, height: 56, borderRadius: Radius.md,
    alignItems: 'center', justifyContent: 'center',
    ...Shadows.glow,
  },
  sizeText: { fontSize: FontSizes.md, fontWeight: '600', color: Colors.textSecondary },
  sizeTextSelected: { fontSize: FontSizes.md, fontWeight: '700', color: Colors.white },
  // CTA
  ctaWrapper: { ...Shadows.glow },
  cta: {
    borderRadius: Radius.lg,
    paddingVertical: 18,
    alignItems: 'center',
  },
  ctaText: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.white },
  ctaTextDisabled: { color: Colors.textMuted },
});

export default ShoeDetailScreen;
