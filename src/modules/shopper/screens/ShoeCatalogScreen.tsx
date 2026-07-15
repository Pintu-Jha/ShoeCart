// ─── modules/shopper/screens/ShoeCatalogScreen.tsx ───────────────────────────
import React from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, StatusBar, Dimensions, Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppSelector, useAppDispatch } from '../../../app/hooks';
import { setRole } from '../../auth/store/authSlice';
import { Shoe }   from '../../../core/types';
import { UserStackParamList } from '../navigation/UserNavigator';
import ScreenHeader from '../../../core/components/ScreenHeader';
import EmptyState   from '../../../core/components/EmptyState';
import PricePill    from '../../../core/components/PricePill';
import Icon         from '../../../core/components/Icon';
import { Colors, Radii, Spacing, FontSizes, Shadows } from '../../../core/theme';

type Props = NativeStackScreenProps<UserStackParamList, 'ShoeCatalog'>;
const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - Spacing.lg * 3) / 2;

// ─── Shoe Card ────────────────────────────────────────────────────────────────
const ShoeCard = ({ item, onPress }: { item: Shoe; onPress: () => void }) => (
  <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[styles.card, { width: CARD_WIDTH }]}>
    <View style={styles.cardImgBox}>
      {item.imageUri ? (
        <Image source={{ uri: item.imageUri }} style={styles.cardImg} />
      ) : (
        <LinearGradient colors={['#22223B', '#1A1A2E']} style={styles.cardImgPlaceholder}>
          <Icon name="directions-run" size={46} color={Colors.border} />
        </LinearGradient>
      )}
      <View style={styles.priceOverlay}>
        <PricePill price={item.price} />
      </View>
    </View>
    <View style={styles.cardInfo}>
      <Text style={styles.cardBrand} numberOfLines={1}>{item.brand.toUpperCase()}</Text>
      <Text style={styles.cardName}  numberOfLines={2}>{item.name}</Text>
      <View style={styles.cardSizes}>
        {item.sizes.slice(0, 3).map(s => (
          <View key={s} style={styles.sizeChip}>
            <Text style={styles.sizeChipTxt}>{s}</Text>
          </View>
        ))}
        {item.sizes.length > 3 && <Text style={styles.moreSize}>+{item.sizes.length - 3}</Text>}
      </View>
    </View>
  </TouchableOpacity>
);

// ─── Screen ───────────────────────────────────────────────────────────────────
const ShoeCatalogScreen = ({ navigation }: Props) => {
  const shoes     = useAppSelector(s => s.shoes.items.filter(shoe => (shoe.stock ?? 0) > 0));
  const cartCount = useAppSelector(s => s.cart.items.reduce((a, i) => a + i.qty, 0));
  const dispatch  = useAppDispatch();
  const insets    = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScreenHeader
        title="Explore Kicks"
        subtitle="Welcome back"
        paddingTop={insets.top + 8}
        onBack={() => dispatch(setRole(null))}
        backIconName="logout"
        right={
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={() => navigation.navigate('Orders')} style={styles.iconBtn}>
              <Icon name="receipt-long" size={20} color={Colors.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={[styles.iconBtn, styles.cartBtn]}>
              <Icon name="shopping-cart" size={20} color={Colors.textPrimary} />
              {cartCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeTxt}>{cartCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        }
      />
      <FlatList
        data={shoes}
        numColumns={2}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ShoeCard item={item} onPress={() => navigation.navigate('ShoeDetail', { shoeId: item.id })} />
        )}
        ListEmptyComponent={
          <EmptyState iconName="inventory-2" title="No shoes yet" subtitle="Ask an admin to add some shoes!" />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  iconBtn: { width: 38, height: 38, borderRadius: Radii.full, backgroundColor: Colors.surfaceHigh, alignItems: 'center', justifyContent: 'center' },
  cartBtn: { position: 'relative' },
  cartBadge: { position: 'absolute', top: -3, right: -3, minWidth: 16, height: 16, borderRadius: 8, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
  cartBadgeTxt: { fontSize: 9, fontWeight: '800', color: Colors.white },
  grid: { padding: Spacing.lg, paddingBottom: 40 },
  row:  { justifyContent: 'space-between' },
  card: { marginBottom: Spacing.lg, backgroundColor: Colors.surface, borderRadius: Radii.lg, borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadows.card },
  cardImgBox:         { width: '100%', height: 130, position: 'relative' },
  cardImg:            { width: '100%', height: '100%', resizeMode: 'cover' },
  cardImgPlaceholder: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  priceOverlay:  { position: 'absolute', bottom: 8, right: 8 },
  cardInfo:      { padding: 10 },
  cardBrand:     { fontSize: FontSizes.xs, fontWeight: '700', color: Colors.primaryLight, letterSpacing: 1, marginBottom: 2 },
  cardName:      { fontSize: FontSizes.md, fontWeight: '600', color: Colors.textPrimary, lineHeight: 18, marginBottom: 6 },
  cardSizes:     { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  sizeChip:      { backgroundColor: Colors.surfaceHigh, borderRadius: Radii.sm, paddingHorizontal: 6, paddingVertical: 2, marginRight: 4, marginBottom: 2 },
  sizeChipTxt:   { fontSize: FontSizes.xs, color: Colors.textSecondary },
  moreSize:      { fontSize: FontSizes.xs, color: Colors.textMuted },
});

export default ShoeCatalogScreen;
