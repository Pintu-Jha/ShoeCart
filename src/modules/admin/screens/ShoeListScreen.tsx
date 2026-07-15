// ─── modules/admin/screens/ShoeListScreen.tsx ────────────────────────────────
import React from 'react';
import { View, Text, StyleSheet, FlatList, StatusBar, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppSelector, useAppDispatch } from '../../../app/hooks';
import { deleteShoe } from '../store/shoesSlice';
import { setRole }    from '../../auth/store/authSlice';
import { Shoe }       from '../../../core/types';
import { AdminStackParamList } from '../navigation/AdminNavigator';
import ScreenHeader  from '../../../core/components/ScreenHeader';
import EmptyState    from '../../../core/components/EmptyState';
import ShoeThumbnail from '../../../core/components/ShoeThumbnail';
import PricePill     from '../../../core/components/PricePill';
import BadgePill     from '../../../core/components/BadgePill';
import AppButton     from '../../../core/components/AppButton';
import Icon          from '../../../core/components/Icon';
import { Colors, Radii, Spacing, FontSizes, Shadows } from '../../../core/theme';

type Props = NativeStackScreenProps<AdminStackParamList, 'ShoeList'>;

// ─── Shoe Row ─────────────────────────────────────────────────────────────────
const ShoeRow = ({ shoe, onEdit, onDelete }: { shoe: Shoe; onEdit: () => void; onDelete: () => void }) => (
  <View style={r.row}>
    <ShoeThumbnail size={58} imageUri={shoe.imageUri} />
    <View style={r.info}>
      <Text style={r.brand}>{shoe.brand.toUpperCase()}</Text>
      <Text style={r.name}>{shoe.name}</Text>
      <View style={r.meta}>
        <PricePill price={shoe.price} />
        <Text style={r.sizes}>{shoe.sizes.length} sizes</Text>
        <Text style={r.stock}>• {shoe.stock} in stock</Text>
      </View>
    </View>
    <View style={r.actions}>
      <Icon name="edit"   size={20} color={Colors.primaryLight} onPress={onEdit} />
      <Icon name="delete" size={20} color={Colors.error}        onPress={onDelete} style={{ marginLeft: Spacing.md }} />
    </View>
  </View>
);

const r = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.surface, borderRadius: Radii.lg,
    borderWidth: 1, borderColor: Colors.border,
    padding: Spacing.md, marginBottom: Spacing.md,
    ...Shadows.card,
  },
  info: { flex: 1, marginHorizontal: Spacing.md },
  brand: { fontSize: FontSizes.xs, fontWeight: '800', color: Colors.primaryLight, letterSpacing: 1, marginBottom: 2 },
  name:  { fontSize: FontSizes.md, fontWeight: '600', color: Colors.textPrimary, marginBottom: Spacing.xs },
  meta:  { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  sizes: { fontSize: FontSizes.xs, color: Colors.textMuted },
  stock: { fontSize: FontSizes.xs, color: Colors.textMuted, fontWeight: '600' },
  actions: { flexDirection: 'row', alignItems: 'center' },
});

// ─── Screen ───────────────────────────────────────────────────────────────────
const ShoeListScreen = ({ navigation }: Props) => {
  const shoes    = useAppSelector(s => s.shoes.items);
  const dispatch = useAppDispatch();
  const insets   = useSafeAreaInsets();

  const confirmDelete = (id: string, name: string) =>
    Alert.alert('Delete Shoe', `Remove "${name}" from inventory?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => dispatch(deleteShoe(id)) },
    ]);

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScreenHeader
        title="Inventory"
        subtitle="Admin Panel"
        paddingTop={insets.top + 8}
        onBack={() => dispatch(setRole(null))}
        backIconName="logout"
        right={<BadgePill count={shoes.length} variant="muted" />}
      />

      <View style={s.addWrap}>
        <AppButton label="Add New Shoe" iconName="add" onPress={() => navigation.navigate('ShoeForm', {})} />
      </View>

      <FlatList
        data={shoes}
        keyExtractor={item => item.id}
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ShoeRow
            shoe={item}
            onEdit={() => navigation.navigate('ShoeForm', { shoeId: item.id })}
            onDelete={() => confirmDelete(item.id, item.name)}
          />
        )}
        ListEmptyComponent={
          <EmptyState iconName="inventory-2" title="No shoes yet" subtitle={'Tap "Add New Shoe" to start building your catalog'} />
        }
      />
    </View>
  );
};

const s = StyleSheet.create({
  root:    { flex: 1, backgroundColor: Colors.bg },
  addWrap: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  list:    { paddingHorizontal: Spacing.lg, paddingBottom: 40 },
});

export default ShoeListScreen;
