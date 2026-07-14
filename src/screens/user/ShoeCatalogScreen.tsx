import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Image,
} from 'react-native';
import { Text } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserStackParamList } from '../../navigation/UserNavigator';
import { setRole } from '../../store/slices/authSlice';
import { Shoe } from '../../types';
import { Colors, Spacing, Radius, FontSizes, Shadows } from '../../utils/theme';

type Props = NativeStackScreenProps<UserStackParamList, 'ShoeCatalog'>;
const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - Spacing.lg * 2 - Spacing.sm) / 2;

const ShoeCard = ({ item, onPress }: { item: Shoe; onPress: () => void }) => (
  <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.cardTouch}>
    <View style={styles.card}>
      <View style={styles.cardImageContainer}>
        {item.imageUri ? (
          <Image source={{ uri: item.imageUri }} style={styles.cardImage} />
        ) : (
          <LinearGradient
            colors={[Colors.surfaceElevated, Colors.surface]}
            style={styles.cardImagePlaceholder}
          >
            <Text style={styles.cardEmoji}>👟</Text>
          </LinearGradient>
        )}
        <View style={styles.priceTag}>
          <Text style={styles.priceTagText}>${item.price}</Text>
        </View>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardBrand}>{item.brand}</Text>
        <Text style={styles.cardName} numberOfLines={2}>{item.name}</Text>
        <View style={styles.sizesRow}>
          {item.sizes.slice(0, 3).map(s => (
            <View key={s} style={styles.sizeChip}>
              <Text style={styles.sizeChipText}>{s}</Text>
            </View>
          ))}
          {item.sizes.length > 3 && (
            <Text style={styles.moreSizes}>+{item.sizes.length - 3}</Text>
          )}
        </View>
      </View>
    </View>
  </TouchableOpacity>
);

const ShoeCatalogScreen = ({ navigation }: Props) => {
  const shoes = useAppSelector(state => state.shoes.items);
  const cartCount = useAppSelector(state =>
    state.cart.items.reduce((acc, item) => acc + item.qty, 0)
  );
  const dispatch = useAppDispatch();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

      {/* Header */}
      <LinearGradient colors={[Colors.background, Colors.surface]} style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => dispatch(setRole(null))} style={styles.headerBtn}>
            <Text style={styles.headerBtnText}>⬅</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.headerGreeting}>Good day, Shopper</Text>
            <Text style={styles.headerTitle}>Explore Kicks</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={() => navigation.navigate('Orders')} style={styles.headerBtn}>
              <Text style={styles.headerBtnText}>📦</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={styles.cartBtn}>
              <Text style={styles.headerBtnText}>🛒</Text>
              {cartCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{cartCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      {/* Catalog Grid */}
      <FlatList
        data={shoes}
        numColumns={2}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ShoeCard
            item={item}
            onPress={() => navigation.navigate('ShoeDetail', { shoeId: item.id })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📭</Text>
            <Text style={styles.emptyTitle}>No shoes yet</Text>
            <Text style={styles.emptySubtitle}>Ask an admin to add some shoes!</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  // Header
  header: { paddingTop: StatusBar.currentHeight || 44, paddingBottom: Spacing.md, paddingHorizontal: Spacing.lg },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerGreeting: { fontSize: FontSizes.xs, color: Colors.textMuted },
  headerTitle: { fontSize: FontSizes.xxl, fontWeight: '800', color: Colors.textPrimary },
  headerActions: { flexDirection: 'row', gap: Spacing.sm },
  headerBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center', justifyContent: 'center',
  },
  headerBtnText: { fontSize: 18 },
  cartBtn: { position: 'relative', width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surfaceElevated, alignItems: 'center', justifyContent: 'center' },
  badge: {
    position: 'absolute', top: -4, right: -4,
    width: 18, height: 18, borderRadius: 9,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  badgeText: { fontSize: 10, color: Colors.white, fontWeight: '700' },
  // Grid
  grid: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl, paddingTop: Spacing.md },
  columnWrapper: { justifyContent: 'space-between' },
  // Card
  cardTouch: { width: CARD_WIDTH, marginBottom: Spacing.md, ...Shadows.card },
  card: { backgroundColor: Colors.surfaceCard, borderRadius: Radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border },
  cardImageContainer: { position: 'relative' },
  cardImage: { width: '100%', height: 140, resizeMode: 'cover' },
  cardImagePlaceholder: {
    width: '100%', height: 140,
    alignItems: 'center', justifyContent: 'center',
  },
  cardEmoji: { fontSize: 52 },
  priceTag: {
    position: 'absolute', bottom: 8, right: 8,
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  priceTagText: { fontSize: FontSizes.xs, fontWeight: '800', color: Colors.white },
  cardContent: { padding: Spacing.sm },
  cardBrand: { fontSize: FontSizes.xs, color: Colors.primaryLight, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.8 },
  cardName: { fontSize: FontSizes.md, color: Colors.textPrimary, fontWeight: '600', marginTop: 2 },
  sizesRow: { flexDirection: 'row', alignItems: 'center', marginTop: Spacing.xs, flexWrap: 'wrap', gap: 4 },
  sizeChip: { backgroundColor: Colors.surfaceElevated, borderRadius: Radius.sm, paddingHorizontal: 6, paddingVertical: 2 },
  sizeChipText: { fontSize: 10, color: Colors.textSecondary },
  moreSizes: { fontSize: 10, color: Colors.textMuted },
  // Empty state
  emptyState: { flex: 1, alignItems: 'center', paddingTop: 80 },
  emptyEmoji: { fontSize: 60 },
  emptyTitle: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.textPrimary, marginTop: Spacing.md },
  emptySubtitle: { fontSize: FontSizes.md, color: Colors.textSecondary, marginTop: Spacing.xs },
});

export default ShoeCatalogScreen;
