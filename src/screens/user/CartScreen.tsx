import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { Text } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { removeFromCart, updateCartItemQty, clearCart } from '../../store/slices/cartSlice';
import { placeOrder } from '../../store/slices/ordersSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserStackParamList } from '../../navigation/UserNavigator';
import { Colors, Spacing, Radius, FontSizes, Shadows } from '../../utils/theme';
import { CartItem } from '../../types';

type Props = NativeStackScreenProps<UserStackParamList, 'Cart'>;

interface CartRowProps {
  item: CartItem;
  shoeName: string;
  price: number;
  onRemove: () => void;
  onDecrement: () => void;
  onIncrement: () => void;
}

const CartRow = ({ item, shoeName, price, onRemove, onDecrement, onIncrement }: CartRowProps) => (
  <View style={styles.cartRow}>
    <View style={styles.cartRowImagePlaceholder}>
      <Text style={styles.cartRowEmoji}>👟</Text>
    </View>
    <View style={styles.cartRowInfo}>
      <Text style={styles.cartRowName} numberOfLines={1}>{shoeName}</Text>
      <Text style={styles.cartRowMeta}>Size {item.size}  •  ${price}</Text>
      <Text style={styles.cartRowSubtotal}>${(price * item.qty).toFixed(2)}</Text>
    </View>
    <View style={styles.qtyControl}>
      <TouchableOpacity onPress={onDecrement} style={styles.qtyBtn}>
        <Text style={styles.qtyBtnText}>−</Text>
      </TouchableOpacity>
      <Text style={styles.qtyValue}>{item.qty}</Text>
      <TouchableOpacity onPress={onIncrement} style={styles.qtyBtn}>
        <Text style={styles.qtyBtnText}>+</Text>
      </TouchableOpacity>
    </View>
    <TouchableOpacity onPress={onRemove} style={styles.removeBtn}>
      <Text style={styles.removeBtnText}>✕</Text>
    </TouchableOpacity>
  </View>
);

const CartScreen = ({ navigation }: Props) => {
  const cartItems = useAppSelector(state => state.cart.items);
  const shoes = useAppSelector(state => state.shoes.items);
  const dispatch = useAppDispatch();

  const total = cartItems.reduce((acc, item) => {
    const shoe = shoes.find(s => s.id === item.shoeId);
    return acc + (shoe?.price || 0) * item.qty;
  }, 0);

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      dispatch(placeOrder({
        id: Date.now().toString(),
        items: [...cartItems],
        total,
        date: new Date().toISOString(),
      }));
      dispatch(clearCart());
      navigation.navigate('Orders');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

      {/* Header */}
      <LinearGradient colors={[Colors.background, Colors.surface]} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Cart</Text>
        <Text style={styles.headerCount}>{cartItems.length} item{cartItems.length !== 1 ? 's' : ''}</Text>
      </LinearGradient>

      {cartItems.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={styles.emptyTitle}>Cart is empty</Text>
          <Text style={styles.emptySubtitle}>Browse the catalog and find your perfect pair</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.emptyBtn}>
            <Text style={styles.emptyBtnText}>Browse Shoes</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={item => `${item.shoeId}-${item.size}`}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const shoe = shoes.find(s => s.id === item.shoeId);
              if (!shoe) return null;
              return (
                <CartRow
                  item={item}
                  shoeName={`${shoe.brand} ${shoe.name}`}
                  price={shoe.price}
                  onRemove={() => dispatch(removeFromCart({ shoeId: item.shoeId, size: item.size }))}
                  onDecrement={() => item.qty > 1 && dispatch(updateCartItemQty({ ...item, qty: item.qty - 1 }))}
                  onIncrement={() => dispatch(updateCartItemQty({ ...item, qty: item.qty + 1 }))}
                />
              );
            }}
          />

          {/* Footer */}
          <View style={styles.footer}>
            <View style={styles.footerRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
            </View>
            <TouchableOpacity onPress={handleCheckout} activeOpacity={0.85} style={styles.checkoutWrapper}>
              <LinearGradient
                colors={[Colors.primary, Colors.primaryDark]}
                style={styles.checkoutBtn}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.checkoutText}>Checkout  →</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </>
      )}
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
  headerTitle: { flex: 1, fontSize: FontSizes.xl, fontWeight: '800', color: Colors.textPrimary },
  headerCount: { fontSize: FontSizes.sm, color: Colors.textMuted },
  // List
  list: { padding: Spacing.lg, paddingBottom: 180 },
  // Cart row
  cartRow: {
    backgroundColor: Colors.surfaceCard,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.card,
  },
  cartRowImagePlaceholder: {
    width: 64, height: 64, borderRadius: Radius.md,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center', justifyContent: 'center',
    marginRight: Spacing.md,
  },
  cartRowEmoji: { fontSize: 32 },
  cartRowInfo: { flex: 1 },
  cartRowName: { fontSize: FontSizes.md, fontWeight: '700', color: Colors.textPrimary },
  cartRowMeta: { fontSize: FontSizes.sm, color: Colors.textMuted, marginTop: 2 },
  cartRowSubtotal: { fontSize: FontSizes.md, fontWeight: '700', color: Colors.primaryLight, marginTop: 4 },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginLeft: Spacing.sm,
  },
  qtyBtn: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center', justifyContent: 'center',
  },
  qtyBtnText: { fontSize: 18, color: Colors.textPrimary, lineHeight: 22 },
  qtyValue: { fontSize: FontSizes.md, fontWeight: '700', color: Colors.textPrimary, minWidth: 24, textAlign: 'center' },
  removeBtn: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: 'rgba(239,68,68,0.15)',
    alignItems: 'center', justifyContent: 'center',
    marginLeft: 8,
  },
  removeBtnText: { fontSize: 13, color: Colors.error, fontWeight: '700' },
  // Footer
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    padding: Spacing.lg,
    paddingBottom: Spacing.xl,
    borderTopWidth: 1,
    borderColor: Colors.border,
  },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  totalLabel: { fontSize: FontSizes.lg, color: Colors.textSecondary },
  totalAmount: { fontSize: FontSizes.xxl, fontWeight: '800', color: Colors.textPrimary },
  checkoutWrapper: { ...Shadows.glow },
  checkoutBtn: {
    borderRadius: Radius.lg,
    paddingVertical: 18,
    alignItems: 'center',
  },
  checkoutText: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.white },
  // Empty
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
  emptyEmoji: { fontSize: 72 },
  emptyTitle: { fontSize: FontSizes.xl, fontWeight: '700', color: Colors.textPrimary, marginTop: Spacing.lg },
  emptySubtitle: { fontSize: FontSizes.md, color: Colors.textSecondary, marginTop: Spacing.xs, textAlign: 'center' },
  emptyBtn: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: Radius.full,
    ...Shadows.glow,
  },
  emptyBtnText: { color: Colors.white, fontWeight: '700', fontSize: FontSizes.md },
});

export default CartScreen;
