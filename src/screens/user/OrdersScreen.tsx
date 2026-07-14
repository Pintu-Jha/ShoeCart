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
import { useAppSelector } from '../../store/hooks';
import { Order } from '../../types';
import { Colors, Spacing, Radius, FontSizes, Shadows } from '../../utils/theme';

const OrderCard = ({ order, shoes }: { order: Order; shoes: ReturnType<typeof useAppSelector> }) => {
  const formattedDate = new Date(order.date).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

  return (
    <View style={styles.card}>
      {/* Card header */}
      <LinearGradient
        colors={[Colors.surfaceElevated, Colors.surfaceCard]}
        style={styles.cardHeader}
      >
        <View>
          <Text style={styles.orderId}>Order #{order.id.slice(-6).toUpperCase()}</Text>
          <Text style={styles.orderDate}>{formattedDate}</Text>
        </View>
        <View style={styles.totalPill}>
          <Text style={styles.totalPillText}>${order.total.toFixed(2)}</Text>
        </View>
      </LinearGradient>

      {/* Items */}
      <View style={styles.cardBody}>
        {order.items.map((item, i) => {
          const shoe = (shoes as any[]).find((s: any) => s.id === item.shoeId);
          return (
            <View key={i} style={styles.itemRow}>
              <View style={styles.itemDot} />
              <Text style={styles.itemText} numberOfLines={1}>
                {shoe ? `${shoe.brand} ${shoe.name}` : 'Unknown Shoe'}
              </Text>
              <Text style={styles.itemMeta}>Sz {item.size} × {item.qty}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const OrdersScreen = ({ navigation }: any) => {
  const orders = useAppSelector(state => state.orders.items);
  const shoes = useAppSelector(state => state.shoes.items);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

      {/* Header */}
      <LinearGradient colors={[Colors.background, Colors.surface]} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order History</Text>
        <Text style={styles.headerCount}>{orders.length} order{orders.length !== 1 ? 's' : ''}</Text>
      </LinearGradient>

      <FlatList
        data={[...orders].reverse()} // newest first
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <OrderCard order={item} shoes={shoes} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📦</Text>
            <Text style={styles.emptyTitle}>No orders yet</Text>
            <Text style={styles.emptySubtitle}>Your order history will appear here after checkout</Text>
          </View>
        }
      />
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
  list: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  card: {
    backgroundColor: Colors.surfaceCard,
    borderRadius: Radius.lg,
    marginBottom: Spacing.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.card,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  orderId: { fontSize: FontSizes.md, fontWeight: '700', color: Colors.textPrimary },
  orderDate: { fontSize: FontSizes.xs, color: Colors.textMuted, marginTop: 2 },
  totalPill: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  totalPillText: { fontSize: FontSizes.md, fontWeight: '800', color: Colors.white },
  cardBody: { padding: Spacing.md, gap: Spacing.xs },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  itemDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.primaryLight },
  itemText: { flex: 1, fontSize: FontSizes.sm, color: Colors.textSecondary },
  itemMeta: { fontSize: FontSizes.sm, color: Colors.textMuted, fontWeight: '600' },
  // Empty
  emptyState: { flex: 1, alignItems: 'center', paddingTop: 80 },
  emptyEmoji: { fontSize: 72 },
  emptyTitle: { fontSize: FontSizes.xl, fontWeight: '700', color: Colors.textPrimary, marginTop: Spacing.lg },
  emptySubtitle: { fontSize: FontSizes.md, color: Colors.textSecondary, marginTop: Spacing.xs, textAlign: 'center' },
});

export default OrdersScreen;
