import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from '../../components/Icon';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { removeFromCart, updateCartItemQty, clearCart } from '../../store/slices/cartSlice';
import { placeOrder } from '../../store/slices/ordersSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserStackParamList } from '../../navigation/UserNavigator';
import { CartItem } from '../../types';

type Props = NativeStackScreenProps<UserStackParamList, 'Cart'>;

// ─── Cart Row ─────────────────────────────────────────────────────────────────
interface RowProps {
  item: CartItem;
  name: string;
  price: number;
  onRemove: () => void;
  onDec: () => void;
  onInc: () => void;
}

const CartRow = ({ item, name, price, onRemove, onDec, onInc }: RowProps) => (
  <View style={r.row}>
    <View style={r.thumb}>
      <Icon name="directions-run" size={28} color="#4B5563" />
    </View>
    <View style={r.info}>
      <Text style={r.name} numberOfLines={1}>{name}</Text>
      <Text style={r.meta}>Size {item.size}  ·  ${price} each</Text>
      <Text style={r.subtotal}>${(price * item.qty).toFixed(2)}</Text>
    </View>
    <View style={r.qtyWrap}>
      <TouchableOpacity onPress={onDec} style={r.qtyBtn}>
        <Icon name="remove" size={18} color="#F9FAFB" />
      </TouchableOpacity>
      <Text style={r.qtyVal}>{item.qty}</Text>
      <TouchableOpacity onPress={onInc} style={r.qtyBtn}>
        <Icon name="add" size={18} color="#F9FAFB" />
      </TouchableOpacity>
    </View>
    <TouchableOpacity onPress={onRemove} style={r.removeBtn}>
      <Icon name="close" size={14} color="#EF4444" />
    </TouchableOpacity>
  </View>
);

const r = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1E35', borderRadius: 16, borderWidth: 1, borderColor: '#2D2D4E', padding: 12, marginBottom: 12 },
  thumb: { width: 60, height: 60, borderRadius: 12, backgroundColor: '#22223B', alignItems: 'center', justifyContent: 'center', marginRight: 12, flexShrink: 0 },
  info: { flex: 1, marginRight: 8 },
  name: { fontSize: 14, fontWeight: '700', color: '#F9FAFB' },
  meta: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  subtotal: { fontSize: 14, fontWeight: '700', color: '#A78BFA', marginTop: 4 },
  qtyWrap: { flexDirection: 'row', alignItems: 'center', marginRight: 8 },
  qtyBtn: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#22223B', alignItems: 'center', justifyContent: 'center' },
  qtyVal: { fontSize: 15, fontWeight: '700', color: '#F9FAFB', minWidth: 26, textAlign: 'center' },
  removeBtn: { width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(239,68,68,0.15)', alignItems: 'center', justifyContent: 'center' },
});

// ─── Screen ───────────────────────────────────────────────────────────────────
const CartScreen = ({ navigation }: Props) => {
  const cartItems = useAppSelector(state => state.cart.items);
  const shoes = useAppSelector(state => state.shoes.items);
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();

  const total = cartItems.reduce((acc, item) => {
    const shoe = shoes.find(s => s.id === item.shoeId);
    return acc + (shoe?.price || 0) * item.qty;
  }, 0);

  const handleCheckout = () => {
    if (!cartItems.length) return;
    dispatch(placeOrder({ id: Date.now().toString(), items: [...cartItems], total, date: new Date().toISOString() }));
    dispatch(clearCart());
    navigation.navigate('Orders');
  };

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Header */}
      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
          <Icon name="arrow-back" size={22} color="#F9FAFB" />
        </TouchableOpacity>
        <Text style={s.title}>Your Cart</Text>
        <View style={s.countPill}>
          <Text style={s.countTxt}>{cartItems.length}</Text>
        </View>
      </View>

      {cartItems.length === 0 ? (
        <View style={s.empty}>
          <View style={s.emptyIconWrap}>
            <Icon name="shopping-cart" size={48} color="#4B5563" />
          </View>
          <Text style={s.emptyTitle}>Cart is empty</Text>
          <Text style={s.emptySub}>Browse the catalog and find your perfect pair</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={s.emptyBtn}>
            <Text style={s.emptyBtnTxt}>Browse Shoes</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={item => `${item.shoeId}-${item.size}`}
            contentContainerStyle={[s.list, { paddingBottom: 200 }]}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const shoe = shoes.find(s => s.id === item.shoeId);
              if (!shoe) return null;
              return (
                <CartRow
                  item={item}
                  name={`${shoe.brand} ${shoe.name}`}
                  price={shoe.price}
                  onRemove={() => dispatch(removeFromCart({ shoeId: item.shoeId, size: item.size }))}
                  onDec={() => item.qty > 1 && dispatch(updateCartItemQty({ ...item, qty: item.qty - 1 }))}
                  onInc={() => dispatch(updateCartItemQty({ ...item, qty: item.qty + 1 }))}
                />
              );
            }}
          />
          {/* Sticky footer */}
          <View style={[s.footer, { paddingBottom: insets.bottom + 16 }]}>
            <View style={s.footerTop}>
              <Text style={s.totalLabel}>Total</Text>
              <Text style={s.totalAmt}>${total.toFixed(2)}</Text>
            </View>
            <TouchableOpacity onPress={handleCheckout} activeOpacity={0.85} style={s.checkout}>
              <View style={s.checkoutRow}>
                <Text style={s.checkoutTxt}>Checkout</Text>
                <Icon name="arrow-forward" size={20} color="#fff" />
              </View>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#2D2D4E', backgroundColor: '#0F0F1A' },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#22223B', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  title: { flex: 1, fontSize: 20, fontWeight: '800', color: '#F9FAFB' },
  countPill: { backgroundColor: '#7C3AED', borderRadius: 12, minWidth: 28, height: 28, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  countTxt: { fontSize: 13, fontWeight: '800', color: '#fff' },
  list: { padding: 16 },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#1A1A2E', borderTopWidth: 1, borderTopColor: '#2D2D4E', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 20, paddingTop: 20 },
  footerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  totalLabel: { fontSize: 15, color: '#9CA3AF' },
  totalAmt: { fontSize: 26, fontWeight: '800', color: '#F9FAFB' },
  checkout: { backgroundColor: '#7C3AED', borderRadius: 16, paddingVertical: 16, alignItems: 'center', shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.45, shadowRadius: 14, elevation: 10 },
  checkoutRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  checkoutTxt: { fontSize: 17, fontWeight: '700', color: '#fff' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  emptyIconWrap: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#1E1E35', alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: '#F9FAFB', marginTop: 16 },
  emptySub: { fontSize: 14, color: '#9CA3AF', marginTop: 6, textAlign: 'center', lineHeight: 20 },
  emptyBtn: { marginTop: 24, backgroundColor: '#7C3AED', paddingHorizontal: 32, paddingVertical: 14, borderRadius: 30 },
  emptyBtnTxt: { fontSize: 15, fontWeight: '700', color: '#fff' },
});

export default CartScreen;
