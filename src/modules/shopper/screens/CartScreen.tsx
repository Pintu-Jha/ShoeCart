// ─── modules/shopper/screens/CartScreen.tsx ──────────────────────────────────
import React from 'react';
import {
  View, Text, StyleSheet, FlatList,
  StatusBar, TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppSelector, useAppDispatch } from '../../../app/hooks';
import { removeFromCart, updateCartItemQty, clearCart } from '../store/cartSlice';
import { placeOrder } from '../store/ordersSlice';
import { CartItem } from '../../../core/types';
import { UserStackParamList } from '../navigation/UserNavigator';
import ScreenHeader  from '../../../core/components/ScreenHeader';
import EmptyState    from '../../../core/components/EmptyState';
import ShoeThumbnail from '../../../core/components/ShoeThumbnail';
import BadgePill     from '../../../core/components/BadgePill';
import AppButton     from '../../../core/components/AppButton';
import Icon          from '../../../core/components/Icon';
import { Colors, Radii, Spacing, FontSizes } from '../../../core/theme';
import { formatPrice } from '../../../core/utils';

type Props = NativeStackScreenProps<UserStackParamList, 'Cart'>;

// ─── Cart Row ─────────────────────────────────────────────────────────────────
interface RowProps {
  item: CartItem; name: string; price: number; imageUri?: string;
  onRemove: () => void; onDec: () => void; onInc: () => void;
  decDisabled?: boolean; incDisabled?: boolean;
}
const CartRow = ({ item, name, price, imageUri, onRemove, onDec, onInc, decDisabled, incDisabled }: RowProps) => (
  <View style={r.row}>
    <ShoeThumbnail size={60} imageUri={imageUri} />
    <View style={r.info}>
      <Text style={r.name}      numberOfLines={1}>{name}</Text>
      <Text style={r.meta}>Size {item.size}  ·  {formatPrice(price)} each</Text>
      <Text style={r.subtotal}>{formatPrice(price * item.qty)}</Text>
    </View>
    <View style={r.qtyWrap}>
      <TouchableOpacity onPress={onDec} disabled={decDisabled} style={[r.qtyBtn, decDisabled && { opacity: 0.3 }]}><Icon name="remove" size={18} color={Colors.textPrimary} /></TouchableOpacity>
      <Text style={r.qtyVal}>{item.qty}</Text>
      <TouchableOpacity onPress={onInc} disabled={incDisabled} style={[r.qtyBtn, incDisabled && { opacity: 0.3 }]}><Icon name="add"    size={18} color={Colors.textPrimary} /></TouchableOpacity>
    </View>
    <TouchableOpacity onPress={onRemove} style={r.removeBtn}>
      <Icon name="close" size={14} color={Colors.error} />
    </TouchableOpacity>
  </View>
);

const r = StyleSheet.create({
  row:       { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: Radii.lg, borderWidth: 1, borderColor: Colors.border, padding: Spacing.md, marginBottom: Spacing.md },
  info:      { flex: 1, marginHorizontal: Spacing.md },
  name:      { fontSize: FontSizes.md, fontWeight: '700', color: Colors.textPrimary },
  meta:      { fontSize: FontSizes.sm, color: Colors.textMuted, marginTop: 2 },
  subtotal:  { fontSize: FontSizes.md, fontWeight: '700', color: Colors.primaryLight, marginTop: 4 },
  qtyWrap:   { flexDirection: 'row', alignItems: 'center' },
  qtyBtn:    { width: 30, height: 30, borderRadius: Radii.full, backgroundColor: Colors.surfaceHigh, alignItems: 'center', justifyContent: 'center' },
  qtyVal:    { fontSize: FontSizes.base, fontWeight: '700', color: Colors.textPrimary, minWidth: 26, textAlign: 'center' },
  removeBtn: { width: 28, height: 28, borderRadius: Radii.full, backgroundColor: Colors.errorMuted, alignItems: 'center', justifyContent: 'center', marginLeft: Spacing.sm },
});

// ─── Screen ───────────────────────────────────────────────────────────────────
const CartScreen = ({ navigation }: Props) => {
  const cartItems = useAppSelector(s => s.cart.items);
  const shoes     = useAppSelector(s => s.shoes.items);
  const dispatch  = useAppDispatch();
  const insets    = useSafeAreaInsets();

  const total = cartItems.reduce((acc, item) => {
    const shoe = shoes.find(s => s.id === item.shoeId);
    return acc + (shoe?.price ?? 0) * item.qty;
  }, 0);

  const handleCheckout = () => {
    if (!cartItems.length) return;
    dispatch(placeOrder({ id: Date.now().toString(), items: [...cartItems], total, date: new Date().toISOString() }));
    dispatch(clearCart());
    navigation.navigate('Orders');
  };

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScreenHeader
        title="Your Cart"
        paddingTop={insets.top + 8}
        onBack={() => navigation.goBack()}
        right={<BadgePill count={cartItems.length} />}
      />

      {cartItems.length === 0 ? (
        <View style={s.emptyWrap}>
          <EmptyState iconName="shopping-cart" title="Cart is empty" subtitle="Browse the catalog and find your perfect pair" />
          <AppButton label="Browse Shoes" onPress={() => navigation.goBack()} style={s.browseBtn} />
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
                  imageUri={shoe.imageUri}
                  decDisabled={item.qty <= 1}
                  incDisabled={
                    cartItems.filter(i => i.shoeId === shoe.id).reduce((sum, i) => sum + i.qty, 0) >= (shoe.stock ?? 0)
                  }
                  onRemove={() => dispatch(removeFromCart({ shoeId: item.shoeId, size: item.size }))}
                  onDec={() => item.qty > 1 && dispatch(updateCartItemQty({ ...item, qty: item.qty - 1 }))}
                  onInc={() => {
                    const totalQtyInCart = cartItems.filter(i => i.shoeId === shoe.id).reduce((sum, i) => sum + i.qty, 0);
                    if (totalQtyInCart < (shoe.stock ?? 0)) {
                      dispatch(updateCartItemQty({ ...item, qty: item.qty + 1 }));
                    }
                  }}
                />
              );
            }}
          />
          <View style={[s.footer, { paddingBottom: insets.bottom + 16 }]}>
            <View style={s.footerTop}>
              <Text style={s.totalLabel}>Total</Text>
              <Text style={s.totalAmt}>{formatPrice(total)}</Text>
            </View>
            <AppButton label="Checkout" iconName="arrow-forward" onPress={handleCheckout} />
          </View>
        </>
      )}
    </View>
  );
};

const s = StyleSheet.create({
  root:      { flex: 1, backgroundColor: Colors.bg },
  list:      { padding: Spacing.lg },
  emptyWrap: { flex: 1 },
  browseBtn: { marginHorizontal: Spacing.xxl, marginTop: Spacing.xl },
  footer:    { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#1A1A2E', borderTopWidth: 1, borderTopColor: Colors.border, borderTopLeftRadius: Radii.xxl, borderTopRightRadius: Radii.xxl, paddingHorizontal: Spacing.xl, paddingTop: Spacing.xl },
  footerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg },
  totalLabel: { fontSize: FontSizes.base, color: Colors.textSecondary },
  totalAmt:   { fontSize: FontSizes.h2, fontWeight: '800', color: Colors.textPrimary },
});

export default CartScreen;
