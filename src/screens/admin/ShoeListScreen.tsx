import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  StatusBar,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from '../../components/Icon';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { deleteShoe } from '../../store/slices/shoesSlice';
import { setRole } from '../../store/slices/authSlice';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AdminStackParamList } from '../../navigation/AdminNavigator';
import { Shoe } from '../../types';

type Props = NativeStackScreenProps<AdminStackParamList, 'ShoeList'>;

// ─── Shoe Row ─────────────────────────────────────────────────────────────────
const ShoeRow = ({ shoe, onEdit, onDelete }: { shoe: Shoe; onEdit: () => void; onDelete: () => void }) => (
  <View style={r.row}>
    <View style={r.thumb}>
      <Icon name="directions-run" size={28} color="#4B5563" />
    </View>
    <View style={r.info}>
      <Text style={r.brand}>{shoe.brand.toUpperCase()}</Text>
      <Text style={r.name}>{shoe.name}</Text>
      <View style={r.metaRow}>
        <View style={r.pricePill}>
          <Text style={r.priceTxt}>${shoe.price}</Text>
        </View>
        <Text style={r.sizeCount}>{shoe.sizes.length} sizes</Text>
      </View>
    </View>
    <View style={r.actions}>
      <TouchableOpacity onPress={onEdit} style={r.editBtn}>
        <Icon name="edit" size={17} color="#A78BFA" />
      </TouchableOpacity>
      <TouchableOpacity onPress={onDelete} style={r.delBtn}>
        <Icon name="delete" size={17} color="#EF4444" />
      </TouchableOpacity>
    </View>
  </View>
);

const r = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1E35', borderRadius: 16, borderWidth: 1, borderColor: '#2D2D4E', padding: 12, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
  thumb: { width: 58, height: 58, borderRadius: 12, backgroundColor: '#22223B', alignItems: 'center', justifyContent: 'center', marginRight: 12, flexShrink: 0 },
  info: { flex: 1 },
  brand: { fontSize: 10, fontWeight: '800', color: '#A78BFA', letterSpacing: 1, marginBottom: 2 },
  name: { fontSize: 14, fontWeight: '600', color: '#F9FAFB' },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  pricePill: { backgroundColor: '#7C3AED', borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3, marginRight: 8 },
  priceTxt: { fontSize: 11, fontWeight: '800', color: '#fff' },
  sizeCount: { fontSize: 11, color: '#6B7280' },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  editBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(124,58,237,0.15)', alignItems: 'center', justifyContent: 'center' },
  delBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(239,68,68,0.15)', alignItems: 'center', justifyContent: 'center' },
});

// ─── Screen ───────────────────────────────────────────────────────────────────
const ShoeListScreen = ({ navigation }: Props) => {
  const shoes = useAppSelector(state => state.shoes.items);
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();

  const confirmDelete = (id: string, name: string) => {
    Alert.alert('Delete Shoe', `Remove "${name}" from inventory?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => dispatch(deleteShoe(id)) },
    ]);
  };

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Header */}
      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => dispatch(setRole(null))} style={s.iconBtn}>
          <Icon name="logout" size={20} color="#F9FAFB" />
        </TouchableOpacity>
        <View style={s.headerText}>
          <Text style={s.headerLabel}>Admin Panel</Text>
          <Text style={s.headerTitle}>Inventory</Text>
        </View>
        <View style={s.countBadge}>
          <Text style={s.countTxt}>{shoes.length}</Text>
        </View>
      </View>

      {/* Add button */}
      <View style={s.addWrap}>
        <TouchableOpacity onPress={() => navigation.navigate('ShoeForm', {})} activeOpacity={0.85} style={s.addShadow}>
          <LinearGradient colors={['#7C3AED', '#5B21B6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.addBtn}>
            <Icon name="add" size={20} color="#fff" />
            <Text style={s.addTxt}>Add New Shoe</Text>
          </LinearGradient>
        </TouchableOpacity>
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
          <View style={s.empty}>
            <View style={s.emptyIconWrap}>
              <Icon name="inventory-2" size={48} color="#4B5563" />
            </View>
            <Text style={s.emptyTitle}>No shoes yet</Text>
            <Text style={s.emptySub}>Tap "Add New Shoe" to start building your catalog</Text>
          </View>
        }
      />
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#2D2D4E', backgroundColor: '#0F0F1A' },
  iconBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#22223B', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  headerText: { flex: 1 },
  headerLabel: { fontSize: 11, color: '#6B7280' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#F9FAFB' },
  countBadge: { backgroundColor: '#22223B', borderRadius: 12, minWidth: 32, height: 28, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  countTxt: { fontSize: 14, fontWeight: '700', color: '#A78BFA' },
  addWrap: { paddingHorizontal: 16, paddingVertical: 12 },
  addShadow: { shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 10, elevation: 8 },
  addBtn: { borderRadius: 14, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  addTxt: { fontSize: 15, fontWeight: '700', color: '#fff' },
  list: { paddingHorizontal: 16, paddingBottom: 40 },
  empty: { alignItems: 'center', paddingTop: 80 },
  emptyIconWrap: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#1E1E35', alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#F9FAFB', marginTop: 16 },
  emptySub: { fontSize: 14, color: '#9CA3AF', marginTop: 6, textAlign: 'center', lineHeight: 20 },
});

export default ShoeListScreen;
