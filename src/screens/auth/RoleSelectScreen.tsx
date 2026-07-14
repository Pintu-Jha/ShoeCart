import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from '../../components/Icon';
import { useAppDispatch } from '../../store/hooks';
import { setRole } from '../../store/slices/authSlice';

const { height } = Dimensions.get('window');

const RoleSelectScreen = () => {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <View style={s.blobTR} />
      <View style={s.blobBL} />

      <View style={[s.inner, { paddingTop: insets.top + 48, paddingBottom: insets.bottom + 32 }]}>

        {/* ── Logo ── */}
        <View style={s.logoSection}>
          <LinearGradient colors={['#7C3AED', '#5B21B6']} style={s.logoCircle}>
            <Icon name="storefront" size={40} color="#fff" />
          </LinearGradient>
          <Text style={s.brand}>ShoeCart</Text>
          <Text style={s.tagline}>Your premium sneaker destination</Text>
        </View>

        {/* ── Role Cards ── */}
        <View style={s.cards}>

          {/* Admin */}
          <TouchableOpacity activeOpacity={0.85} onPress={() => dispatch(setRole('Admin'))} style={s.cardShadow}>
            <LinearGradient colors={['#7C3AED', '#5B21B6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.cardFill}>
              <View style={s.cardIconWrap}>
                <Icon name="admin-panel-settings" size={26} color="#fff" />
              </View>
              <View style={s.cardBody}>
                <Text style={s.cardTitle}>Admin</Text>
                <Text style={s.cardDesc}>Manage inventory, add & edit shoes</Text>
              </View>
              <View style={s.arrowCircle}>
                <Icon name="arrow-forward" size={20} color="#fff" />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Shopper */}
          <TouchableOpacity activeOpacity={0.85} onPress={() => dispatch(setRole('User'))} style={[s.cardShadow, { marginTop: 14 }]}>
            <View style={s.cardOutlined}>
              <View style={[s.cardIconWrap, { backgroundColor: 'rgba(124,58,237,0.2)' }]}>
                <Icon name="shopping-bag" size={26} color="#A78BFA" />
              </View>
              <View style={s.cardBody}>
                <Text style={[s.cardTitle, { color: '#F9FAFB' }]}>Shopper</Text>
                <Text style={[s.cardDesc, { color: '#6B7280' }]}>Browse catalog, cart & place orders</Text>
              </View>
              <View style={[s.arrowCircle, { backgroundColor: 'rgba(124,58,237,0.2)' }]}>
                <Icon name="arrow-forward" size={20} color="#A78BFA" />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <Text style={s.footnote}>Auth is mocked for this demo</Text>
      </View>
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  inner: { flex: 1, paddingHorizontal: 24, justifyContent: 'space-between' },
  blobTR: { position: 'absolute', top: -80, right: -80, width: 240, height: 240, borderRadius: 120, backgroundColor: '#7C3AED', opacity: 0.12 },
  blobBL: { position: 'absolute', bottom: -100, left: -80, width: 280, height: 280, borderRadius: 140, backgroundColor: '#A78BFA', opacity: 0.08 },

  // Logo
  logoSection: { alignItems: 'center' },
  logoCircle: {
    width: 88, height: 88, borderRadius: 44,
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
    shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.5, shadowRadius: 16, elevation: 12,
  },
  brand: { fontSize: 34, fontWeight: '800', color: '#F9FAFB', letterSpacing: -0.5 },
  tagline: { fontSize: 14, color: '#6B7280', marginTop: 6 },

  // Cards
  cards: { flex: 1, justifyContent: 'center' },
  cardShadow: { shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 10 },
  cardFill: { borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center' },
  cardOutlined: { borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1E35', borderWidth: 1, borderColor: '#2D2D4E' },
  cardIconWrap: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginRight: 14, flexShrink: 0 },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#fff', marginBottom: 3 },
  cardDesc: { fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 18 },
  arrowCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginLeft: 8, flexShrink: 0 },

  footnote: { textAlign: 'center', fontSize: 11, color: '#4B5563' },
});

export default RoleSelectScreen;
