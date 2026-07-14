import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from '../../components/Icon';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserStackParamList } from '../../navigation/UserNavigator';
import { setRole } from '../../store/slices/authSlice';
import { Shoe } from '../../types';

type Props = NativeStackScreenProps<UserStackParamList, 'ShoeCatalog'>;

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 16 * 3) / 2;

// ─── Shoe Card ────────────────────────────────────────────────────────────────
const ShoeCard = ({ item, onPress }: { item: Shoe; onPress: () => void }) => (
  <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[card.wrap, { width: CARD_WIDTH }]}>
    {/* Image */}
    <View style={card.imageBox}>
      {item.imageUri ? (
        <Image source={{ uri: item.imageUri }} style={card.image} />
      ) : (
        <LinearGradient colors={['#22223B', '#1A1A2E']} style={card.imagePlaceholder}>
          <Icon name="directions-run" size={48} color="#4B5563" />
        </LinearGradient>
      )}
      <View style={card.priceBadge}>
        <Text style={card.priceText}>${item.price}</Text>
      </View>
    </View>

    {/* Info */}
    <View style={card.info}>
      <Text style={card.brand} numberOfLines={1}>{item.brand.toUpperCase()}</Text>
      <Text style={card.name} numberOfLines={2}>{item.name}</Text>
      <View style={card.sizes}>
        {item.sizes.slice(0, 3).map(s => (
          <View key={s} style={card.chip}>
            <Text style={card.chipText}>{s}</Text>
          </View>
        ))}
        {item.sizes.length > 3 && (
          <Text style={card.more}>+{item.sizes.length - 3}</Text>
        )}
      </View>
    </View>
  </TouchableOpacity>
);

const card = StyleSheet.create({
  wrap: { marginBottom: 16, backgroundColor: '#1E1E35', borderRadius: 16, borderWidth: 1, borderColor: '#2D2D4E', overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
  imageBox: { position: 'relative', width: '100%', height: 130 },
  image: { width: '100%', height: '100%', resizeMode: 'cover' },
  imagePlaceholder: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  priceBadge: { position: 'absolute', bottom: 8, right: 8, backgroundColor: '#7C3AED', borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3 },
  priceText: { fontSize: 11, fontWeight: '800', color: '#fff' },
  info: { padding: 10 },
  brand: { fontSize: 10, fontWeight: '700', color: '#A78BFA', letterSpacing: 1, marginBottom: 2 },
  name: { fontSize: 13, fontWeight: '600', color: '#F9FAFB', lineHeight: 18, marginBottom: 6 },
  sizes: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  chip: { backgroundColor: '#22223B', borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2, marginRight: 4, marginBottom: 2 },
  chipText: { fontSize: 10, color: '#9CA3AF' },
  more: { fontSize: 10, color: '#6B7280' },
});

// ─── Screen ───────────────────────────────────────────────────────────────────
const ShoeCatalogScreen = ({ navigation }: Props) => {
  const shoes = useAppSelector(state => state.shoes.items);
  const cartCount = useAppSelector(state => state.cart.items.reduce((acc, i) => acc + i.qty, 0));
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Header */}
      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => dispatch(setRole(null))} style={s.iconBtn}>
          <Icon name="logout" size={20} color="#F9FAFB" />
        </TouchableOpacity>
        <View style={s.headerCenter}>
          <Text style={s.greeting}>Welcome back</Text>
          <Text style={s.pageTitle}>Explore Kicks</Text>
        </View>
        <View style={s.headerRight}>
          <TouchableOpacity onPress={() => navigation.navigate('Orders')} style={s.iconBtn}>
            <Icon name="receipt-long" size={20} color="#F9FAFB" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={[s.iconBtn, s.cartBtn]}>
            <Icon name="shopping-cart" size={20} color="#F9FAFB" />
            {cartCount > 0 && (
              <View style={s.badge}>
                <Text style={s.badgeTxt}>{cartCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Grid */}
      <FlatList
        data={shoes}
        numColumns={2}
        keyExtractor={item => item.id}
        contentContainerStyle={s.grid}
        columnWrapperStyle={s.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ShoeCard item={item} onPress={() => navigation.navigate('ShoeDetail', { shoeId: item.id })} />
        )}
        ListEmptyComponent={
          <View style={s.empty}>
            <View style={s.emptyIconWrap}>
              <Icon name="inventory-2" size={48} color="#4B5563" />
            </View>
            <Text style={s.emptyTitle}>No shoes yet</Text>
            <Text style={s.emptySub}>Ask an admin to add some shoes!</Text>
          </View>
        }
      />
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#0F0F1A', borderBottomWidth: 1, borderBottomColor: '#2D2D4E' },
  headerCenter: { flex: 1, paddingHorizontal: 12 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  greeting: { fontSize: 11, color: '#6B7280', marginBottom: 1 },
  pageTitle: { fontSize: 20, fontWeight: '800', color: '#F9FAFB' },
  iconBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#22223B', alignItems: 'center', justifyContent: 'center' },
  cartBtn: { position: 'relative' },
  badge: { position: 'absolute', top: -3, right: -3, minWidth: 16, height: 16, borderRadius: 8, backgroundColor: '#7C3AED', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
  badgeTxt: { fontSize: 9, fontWeight: '800', color: '#fff' },
  grid: { padding: 16, paddingBottom: 40 },
  row: { justifyContent: 'space-between' },
  empty: { alignItems: 'center', paddingTop: 80 },
  emptyIconWrap: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#1E1E35', alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#F9FAFB', marginTop: 16 },
  emptySub: { fontSize: 14, color: '#9CA3AF', marginTop: 6, textAlign: 'center' },
});

export default ShoeCatalogScreen;
