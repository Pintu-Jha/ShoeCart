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
import { useAppSelector } from '../../store/hooks';
import { Order } from '../../types';

// ─── Order Card ───────────────────────────────────────────────────────────────
const OrderCard = ({ order, shoes }: { order: Order; shoes: any[] }) => {
  const date = new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  return (
    <View style={c.card}>
      <View style={c.cardHead}>
        <View style={c.cardHeadLeft}>
          <View style={c.orderIconWrap}>
            <Icon name="receipt-long" size={18} color="#A78BFA" />
          </View>
          <View>
            <Text style={c.orderId}>#{order.id.slice(-6).toUpperCase()}</Text>
            <Text style={c.orderDate}>{date}</Text>
          </View>
        </View>
        <View style={c.totalPill}>
          <Text style={c.totalPillTxt}>${order.total.toFixed(2)}</Text>
        </View>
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
  card: { backgroundColor: '#1E1E35', borderRadius: 16, borderWidth: 1, borderColor: '#2D2D4E', marginBottom: 14, overflow: 'hidden' },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderBottomWidth: 1, borderBottomColor: '#2D2D4E', backgroundColor: '#22223B' },
  cardHeadLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  orderIconWrap: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(124,58,237,0.2)', alignItems: 'center', justifyContent: 'center' },
  orderId: { fontSize: 15, fontWeight: '800', color: '#F9FAFB' },
  orderDate: { fontSize: 11, color: '#6B7280', marginTop: 1 },
  totalPill: { backgroundColor: '#7C3AED', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  totalPillTxt: { fontSize: 14, fontWeight: '800', color: '#fff' },
  items: { padding: 14 },
  itemRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 5 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#A78BFA', marginRight: 10, flexShrink: 0 },
  itemName: { flex: 1, fontSize: 13, color: '#9CA3AF' },
  itemMeta: { fontSize: 12, color: '#6B7280', fontWeight: '600', marginLeft: 8 },
});

// ─── Screen ───────────────────────────────────────────────────────────────────
const OrdersScreen = ({ navigation }: any) => {
  const orders = useAppSelector(state => [...state.orders.items].reverse());
  const shoes = useAppSelector(state => state.shoes.items);
  const insets = useSafeAreaInsets();

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
          <Icon name="arrow-back" size={22} color="#F9FAFB" />
        </TouchableOpacity>
        <Text style={s.title}>Order History</Text>
        <View style={s.countPill}>
          <Text style={s.countTxt}>{orders.length}</Text>
        </View>
      </View>

      <FlatList
        data={orders}
        keyExtractor={item => item.id}
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <OrderCard order={item} shoes={shoes} />}
        ListEmptyComponent={
          <View style={s.empty}>
            <View style={s.emptyIconWrap}>
              <Icon name="inventory-2" size={48} color="#4B5563" />
            </View>
            <Text style={s.emptyTitle}>No orders yet</Text>
            <Text style={s.emptySub}>Your order history will appear here after checkout</Text>
          </View>
        }
      />
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#2D2D4E', backgroundColor: '#0F0F1A' },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#22223B', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  title: { flex: 1, fontSize: 20, fontWeight: '800', color: '#F9FAFB' },
  countPill: { backgroundColor: '#22223B', borderRadius: 12, minWidth: 28, height: 28, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  countTxt: { fontSize: 13, fontWeight: '700', color: '#A78BFA' },
  list: { padding: 16, paddingBottom: 40 },
  empty: { alignItems: 'center', paddingTop: 80 },
  emptyIconWrap: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#1E1E35', alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#F9FAFB', marginTop: 16 },
  emptySub: { fontSize: 14, color: '#9CA3AF', marginTop: 6, textAlign: 'center', lineHeight: 20 },
});

export default OrdersScreen;
