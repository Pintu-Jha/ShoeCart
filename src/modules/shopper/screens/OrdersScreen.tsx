// ─── modules/shopper/screens/OrdersScreen.tsx ────────────────────────────────
import React from 'react';
import { View, Text, StyleSheet, FlatList, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppSelector } from '../../../app/hooks';
import { Order } from '../../../core/types';
import ScreenHeader from '../../../core/components/ScreenHeader';
import EmptyState   from '../../../core/components/EmptyState';
import BadgePill    from '../../../core/components/BadgePill';
import PricePill    from '../../../core/components/PricePill';
import Icon         from '../../../core/components/Icon';
import { Colors, Radii, Spacing, FontSizes } from '../../../core/theme';

// ─── Order Card ───────────────────────────────────────────────────────────────
const OrderCard = ({ order, shoes }: { order: Order; shoes: any[] }) => {
  const date = new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  return (
    <View style={c.card}>
      <View style={c.cardHead}>
        <View style={c.headLeft}>
          <View style={c.headIcon}>
            <Icon name="receipt-long" size={18} color={Colors.primaryLight} />
          </View>
          <View>
            <Text style={c.orderId}>#{order.id.slice(-6).toUpperCase()}</Text>
            <Text style={c.orderDate}>{date}</Text>
          </View>
        </View>
        <PricePill price={order.total} />
      </View>
      <View style={c.items}>
        {order.items.map((item, i) => {
          const shoe = shoes.find(s => s.id === item.shoeId);
          return (
            <View key={i} style={c.itemRow}>
              <View style={c.dot} />
              <Text style={c.itemName} numberOfLines={1}>
                {shoe ? `${shoe.brand} ${shoe.name}` : 'Deleted shoe'}
              </Text>
              <Text style={c.itemMeta}>Sz {item.size} × {item.qty}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const c = StyleSheet.create({
  card:      { backgroundColor: Colors.surface, borderRadius: Radii.lg, borderWidth: 1, borderColor: Colors.border, marginBottom: Spacing.md, overflow: 'hidden' },
  cardHead:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border, backgroundColor: Colors.surfaceHigh },
  headLeft:  { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  headIcon:  { width: 36, height: 36, borderRadius: Radii.full, backgroundColor: Colors.primaryMuted, alignItems: 'center', justifyContent: 'center' },
  orderId:   { fontSize: FontSizes.base, fontWeight: '800', color: Colors.textPrimary },
  orderDate: { fontSize: FontSizes.xs, color: Colors.textMuted, marginTop: 1 },
  items:     { padding: Spacing.md },
  itemRow:   { flexDirection: 'row', alignItems: 'center', paddingVertical: 5 },
  dot:       { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.primaryLight, marginRight: Spacing.sm, flexShrink: 0 },
  itemName:  { flex: 1, fontSize: FontSizes.sm, color: Colors.textSecondary },
  itemMeta:  { fontSize: FontSizes.sm, color: Colors.textMuted, fontWeight: '600', marginLeft: Spacing.sm },
});

// ─── Screen ───────────────────────────────────────────────────────────────────
const OrdersScreen = ({ navigation }: any) => {
  const orders = useAppSelector(s => [...s.orders.items].reverse());
  const shoes  = useAppSelector(s => s.shoes.items);
  const insets = useSafeAreaInsets();

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScreenHeader
        title="Order History"
        paddingTop={insets.top + 8}
        onBack={() => navigation.goBack()}
        right={<BadgePill count={orders.length} variant="muted" />}
      />
      <FlatList
        data={orders}
        keyExtractor={item => item.id}
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <OrderCard order={item} shoes={shoes} />}
        ListEmptyComponent={
          <EmptyState iconName="inventory-2" title="No orders yet" subtitle="Your order history will appear here after checkout" />
        }
      />
    </View>
  );
};

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  list: { padding: Spacing.lg, paddingBottom: 40 },
});

export default OrdersScreen;
