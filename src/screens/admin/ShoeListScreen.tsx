import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  StatusBar,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Text } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { deleteShoe } from '../../store/slices/shoesSlice';
import { setRole } from '../../store/slices/authSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AdminStackParamList } from '../../navigation/AdminNavigator';
import { Shoe } from '../../types';
import { Colors, Spacing, Radius, FontSizes, Shadows } from '../../utils/theme';

type Props = NativeStackScreenProps<AdminStackParamList, 'ShoeList'>;

interface ShoeRowProps {
  shoe: Shoe;
  onEdit: () => void;
  onDelete: () => void;
}

const ShoeRow = ({ shoe, onEdit, onDelete }: ShoeRowProps) => (
  <View style={styles.shoeRow}>
    <View style={styles.shoeRowLeft}>
      <LinearGradient
        colors={[Colors.surfaceElevated, Colors.surface]}
        style={styles.shoeRowThumb}
      >
        <Text style={styles.shoeRowEmoji}>👟</Text>
      </LinearGradient>
      <View style={styles.shoeRowInfo}>
        <Text style={styles.shoeRowBrand}>{shoe.brand}</Text>
        <Text style={styles.shoeRowName}>{shoe.name}</Text>
        <View style={styles.shoeRowMetaRow}>
          <View style={styles.pricePill}>
            <Text style={styles.pricePillText}>${shoe.price}</Text>
          </View>
          <Text style={styles.sizesText}>{shoe.sizes.length} sizes</Text>
        </View>
      </View>
    </View>
    <View style={styles.shoeRowActions}>
      <TouchableOpacity onPress={onEdit} style={styles.editBtn}>
        <Text style={styles.editBtnText}>✏️</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
        <Text style={styles.deleteBtnText}>🗑</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const ShoeListScreen = ({ navigation }: Props) => {
  const shoes = useAppSelector(state => state.shoes.items);
  const dispatch = useAppDispatch();

  const confirmDelete = (id: string, name: string) => {
    Alert.alert('Delete Shoe', `Remove "${name}" from inventory?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => dispatch(deleteShoe(id)) },
    ]);
  };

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
            <Text style={styles.headerLabel}>Admin Panel</Text>
            <Text style={styles.headerTitle}>Inventory</Text>
          </View>
          <View style={styles.countBadge}>
            <Text style={styles.countBadgeText}>{shoes.length}</Text>
          </View>
        </View>

        {/* Add button */}
        <TouchableOpacity
          onPress={() => navigation.navigate('ShoeForm', {})}
          activeOpacity={0.85}
          style={styles.addBtnWrapper}
        >
          <LinearGradient
            colors={[Colors.primary, Colors.primaryDark]}
            style={styles.addBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.addBtnText}>+ Add New Shoe</Text>
          </LinearGradient>
        </TouchableOpacity>
      </LinearGradient>

      <FlatList
        data={shoes}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ShoeRow
            shoe={item}
            onEdit={() => navigation.navigate('ShoeForm', { shoeId: item.id })}
            onDelete={() => confirmDelete(item.id, item.name)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📭</Text>
            <Text style={styles.emptyTitle}>No shoes yet</Text>
            <Text style={styles.emptySubtitle}>Tap "Add New Shoe" to start building your catalog</Text>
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
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  headerBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center', justifyContent: 'center',
  },
  headerBtnText: { fontSize: 18, color: Colors.textPrimary, fontWeight: '700' },
  headerLabel: { fontSize: FontSizes.xs, color: Colors.textMuted },
  headerTitle: { fontSize: FontSizes.xxl, fontWeight: '800', color: Colors.textPrimary },
  countBadge: {
    marginLeft: 'auto',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radius.full,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  countBadgeText: { fontSize: FontSizes.md, fontWeight: '700', color: Colors.primaryLight },
  addBtnWrapper: { ...Shadows.glow },
  addBtn: { borderRadius: Radius.lg, paddingVertical: 14, alignItems: 'center' },
  addBtnText: { fontSize: FontSizes.md, fontWeight: '700', color: Colors.white },
  // List
  list: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  shoeRow: {
    backgroundColor: Colors.surfaceCard,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.card,
  },
  shoeRowLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  shoeRowThumb: {
    width: 60, height: 60, borderRadius: Radius.md,
    alignItems: 'center', justifyContent: 'center',
    marginRight: Spacing.md,
  },
  shoeRowEmoji: { fontSize: 30 },
  shoeRowInfo: { flex: 1 },
  shoeRowBrand: {
    fontSize: FontSizes.xs, fontWeight: '700',
    color: Colors.primaryLight, textTransform: 'uppercase', letterSpacing: 0.8,
  },
  shoeRowName: { fontSize: FontSizes.md, fontWeight: '600', color: Colors.textPrimary, marginTop: 2 },
  shoeRowMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  pricePill: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingHorizontal: 8, paddingVertical: 2,
  },
  pricePillText: { fontSize: 11, fontWeight: '700', color: Colors.white },
  sizesText: { fontSize: 11, color: Colors.textMuted },
  // Actions
  shoeRowActions: { flexDirection: 'row', gap: 8, marginLeft: Spacing.sm },
  editBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(124,58,237,0.15)',
    alignItems: 'center', justifyContent: 'center',
  },
  editBtnText: { fontSize: 16 },
  deleteBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(239,68,68,0.15)',
    alignItems: 'center', justifyContent: 'center',
  },
  deleteBtnText: { fontSize: 16 },
  // Empty
  emptyState: { flex: 1, alignItems: 'center', paddingTop: 80 },
  emptyEmoji: { fontSize: 72 },
  emptyTitle: { fontSize: FontSizes.xl, fontWeight: '700', color: Colors.textPrimary, marginTop: Spacing.lg },
  emptySubtitle: { fontSize: FontSizes.md, color: Colors.textSecondary, marginTop: Spacing.xs, textAlign: 'center' },
});

export default ShoeListScreen;
