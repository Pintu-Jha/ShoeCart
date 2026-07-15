// ─── modules/auth/screens/RoleSelectScreen.tsx ───────────────────────────────
import React from 'react';
import {
  View, Text, StyleSheet, StatusBar,
  TouchableOpacity, Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useAppDispatch } from '../../../app/hooks';
import { setRole } from '../store/authSlice';
import Icon from '../../../core/components/Icon';
import { Colors, Radii, Spacing, FontSizes, Shadows } from '../../../core/theme';

const { width, height } = Dimensions.get('window');

const RoleSelectScreen = () => {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Full screen gradient */}
      <LinearGradient
        colors={['#1E0A4E', '#150833', '#0A0A1A']}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Decorative rings */}
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <View style={[s.ring, { width: 260, height: 260, borderRadius: 130, top: height * 0.12 - 130, left: width / 2 - 130, borderColor: 'rgba(124,58,237,0.3)' }]} />
        <View style={[s.ring, { width: 400, height: 400, borderRadius: 200, top: height * 0.12 - 200, left: width / 2 - 200, borderColor: 'rgba(124,58,237,0.15)' }]} />
        <View style={[s.ring, { width: 540, height: 540, borderRadius: 270, top: height * 0.12 - 270, left: width / 2 - 270, borderColor: 'rgba(124,58,237,0.07)' }]} />
      </View>

      {/* Hero logo section */}
      <View style={[s.top, { paddingTop: insets.top + 48 }]}>
        <View style={s.glowRing}>
          <LinearGradient colors={['#7C3AED', '#4C1D95']} style={s.logoCircle}>
            <Icon name="storefront" size={40} color="#fff" />
          </LinearGradient>
        </View>
        <Text style={s.appName}>ShoeCart</Text>
        <Text style={s.tagline}>Premium Sneakers, Curated For You</Text>
      </View>

      {/* Role selection sheet */}
      <View style={[s.sheet, { paddingBottom: insets.bottom + 24 }]}>
        <Text style={s.sheetLabel}>CONTINUE AS</Text>

        {/* Admin */}
        <TouchableOpacity activeOpacity={0.85} onPress={() => dispatch(setRole('Admin'))}>
          <View style={[s.card, s.cardAdmin]}>
            <LinearGradient
              colors={['#6D28D9', '#7C3AED']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={[StyleSheet.absoluteFill, { borderRadius: Radii.lg }]}
            />
            <View style={s.cardIconBox}>
              <Icon name="admin-panel-settings" size={22} color="#fff" />
            </View>
            <View style={s.cardTextBox}>
              <Text style={s.cardTitle}>Admin</Text>
              <Text style={s.cardSub}>Manage inventory & catalog</Text>
            </View>
            <View style={[s.cardArrow, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <Icon name="chevron-right" size={20} color="#fff" />
            </View>
          </View>
        </TouchableOpacity>

        {/* Shopper */}
        <TouchableOpacity activeOpacity={0.85} onPress={() => dispatch(setRole('User'))} style={{ marginTop: 14 }}>
          <View style={[s.card, s.cardShopper]}>
            <View style={[s.cardIconBox, { backgroundColor: 'rgba(124,58,237,0.2)' }]}>
              <Icon name="shopping-bag" size={22} color={Colors.primaryLight} />
            </View>
            <View style={s.cardTextBox}>
              <Text style={[s.cardTitle, { color: Colors.textPrimary }]}>Shopper</Text>
              <Text style={[s.cardSub, { color: Colors.textMuted }]}>Browse, cart & place orders</Text>
            </View>
            <View style={[s.cardArrow, { backgroundColor: 'rgba(124,58,237,0.15)' }]}>
              <Icon name="chevron-right" size={20} color={Colors.primaryLight} />
            </View>
          </View>
        </TouchableOpacity>

        <Text style={s.footnote}>Auth is mocked — no real sign-in required</Text>
      </View>
    </View>
  );
};

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0A0A1A' },
  ring: { position: 'absolute', borderWidth: 1 },

  top: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  glowRing: {
    width: 110, height: 110, borderRadius: 55,
    backgroundColor: 'rgba(124,58,237,0.18)',
    alignItems: 'center', justifyContent: 'center', marginBottom: 22,
    ...Shadows.glow,
  },
  logoCircle: { width: 82, height: 82, borderRadius: 41, alignItems: 'center', justifyContent: 'center' },
  appName: { fontSize: 36, fontWeight: '800', color: Colors.textPrimary, letterSpacing: -0.8, marginBottom: 8 },
  tagline:  { fontSize: 14, color: Colors.primaryLight, letterSpacing: 0.2 },

  sheet: {
    paddingHorizontal: Spacing.xl, paddingTop: Spacing.xl,
    backgroundColor: 'rgba(10,10,26,0.9)',
    borderTopLeftRadius: 32, borderTopRightRadius: 32,
    borderTopWidth: 1, borderColor: 'rgba(124,58,237,0.2)',
  },
  sheetLabel: {
    fontSize: FontSizes.xs, fontWeight: '800', color: Colors.textDisabled,
    letterSpacing: 2, textAlign: 'center', marginBottom: Spacing.xl,
  },

  card: {
    borderRadius: Radii.lg, minHeight: 68,
    paddingVertical: 14, paddingHorizontal: 14,
    flexDirection: 'row', alignItems: 'center',
    overflow: 'hidden',
  },
  cardAdmin:   {},
  cardShopper: { backgroundColor: '#161626', borderWidth: 1, borderColor: Colors.border },
  cardIconBox: {
    width: 44, height: 44, borderRadius: Radii.md,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center', justifyContent: 'center', marginRight: 14, flexShrink: 0,
  },
  cardTextBox: { flex: 1 },
  cardTitle:   { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.white, marginBottom: 3 },
  cardSub:     { fontSize: FontSizes.sm, color: 'rgba(255,255,255,0.6)', lineHeight: 17 },
  cardArrow:   {
    width: 30, height: 30, borderRadius: 9,
    alignItems: 'center', justifyContent: 'center', marginLeft: 10, flexShrink: 0,
  },

  footnote: { textAlign: 'center', fontSize: FontSizes.xs, color: Colors.textDisabled, marginTop: Spacing.xl },
});

export default RoleSelectScreen;
