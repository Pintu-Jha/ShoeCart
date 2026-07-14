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

const { width, height } = Dimensions.get('window');

const RoleSelectScreen = () => {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Full screen gradient background */}
      <LinearGradient
        colors={['#1E0A4E', '#150833', '#0A0A1A']}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Decorative rings */}
      <View style={[s.ring, { width: 260, height: 260, borderRadius: 130, top: height * 0.12 - 130, left: width / 2 - 130, borderColor: 'rgba(124,58,237,0.3)' }]} />
      <View style={[s.ring, { width: 400, height: 400, borderRadius: 200, top: height * 0.12 - 200, left: width / 2 - 200, borderColor: 'rgba(124,58,237,0.15)' }]} />
      <View style={[s.ring, { width: 540, height: 540, borderRadius: 270, top: height * 0.12 - 270, left: width / 2 - 270, borderColor: 'rgba(124,58,237,0.07)' }]} />

      {/* ── Top: Logo ── */}
      <View style={[s.top, { paddingTop: insets.top + 48 }]}>
        <View style={s.glowRing}>
          <LinearGradient colors={['#7C3AED', '#4C1D95']} style={s.logoCircle}>
            <Icon name="storefront" size={40} color="#fff" />
          </LinearGradient>
        </View>
        <Text style={s.appName}>ShoeCart</Text>
        <Text style={s.tagline}>Premium Sneakers, Curated For You</Text>
      </View>

      {/* ── Bottom: Cards ── */}
      <View style={[s.bottom, { paddingBottom: insets.bottom + 24 }]}>
        <Text style={s.label}>CONTINUE AS</Text>

        {/* Admin Button */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => dispatch(setRole('Admin'))}
          style={s.btnShadow}
        >
          {/* View handles flex layout; LinearGradient is pure background */}
          <View style={[s.btn, s.btnAdmin]}>
            <LinearGradient
              colors={['#6D28D9', '#7C3AED']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
            <View style={s.btnIconWrap}>
              <Icon name="admin-panel-settings" size={24} color="#fff" />
            </View>
            <View style={s.btnTextWrap}>
              <Text style={s.btnTitle}>Admin</Text>
              <Text style={s.btnSubtitle}>Manage inventory & catalog</Text>
            </View>
            <View style={s.btnArrow}>
              <Icon name="chevron-right" size={22} color="rgba(255,255,255,0.8)" />
            </View>
          </View>
        </TouchableOpacity>

        {/* Shopper Button */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => dispatch(setRole('User'))}
          style={[s.btnShadow, { marginTop: 14 }]}
        >
          <View style={[s.btn, s.btnOutlined]}>
            <View style={[s.btnIconWrap, { backgroundColor: 'rgba(124,58,237,0.2)' }]}>
              <Icon name="shopping-bag" size={24} color="#A78BFA" />
            </View>
            <View style={s.btnTextWrap}>
              <Text style={[s.btnTitle, { color: '#F9FAFB' }]}>Shopper</Text>
              <Text style={[s.btnSubtitle, { color: '#9CA3AF' }]}>Browse, cart & place orders</Text>
            </View>
            <View style={[s.btnArrow, { backgroundColor: 'rgba(124,58,237,0.15)' }]}>
              <Icon name="chevron-right" size={22} color="#A78BFA" />
            </View>
          </View>
        </TouchableOpacity>

        <Text style={s.footnote}>Auth is mocked — no real sign-in required</Text>
      </View>
    </View>
  );
};

const s = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0A0A1A',
  },

  // Rings
  ring: {
    position: 'absolute',
    borderWidth: 1,
  },

  // Top section
  top: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowRing: {
    width: 110, height: 110, borderRadius: 55,
    backgroundColor: 'rgba(124,58,237,0.18)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7, shadowRadius: 30, elevation: 20,
  },
  logoCircle: {
    width: 82, height: 82, borderRadius: 41,
    alignItems: 'center', justifyContent: 'center',
  },
  appName: {
    fontSize: 36, fontWeight: '800',
    color: '#FFFFFF', letterSpacing: -0.8, marginBottom: 8,
  },
  tagline: {
    fontSize: 14, color: '#8B5CF6', letterSpacing: 0.2, textAlign: 'center',
  },

  // Bottom section
  bottom: {
    paddingHorizontal: 24,
    paddingTop: 24,
    backgroundColor: 'rgba(10,10,26,0.9)',
    borderTopLeftRadius: 32, borderTopRightRadius: 32,
    borderTopWidth: 1, borderColor: 'rgba(124,58,237,0.2)',
  },
  label: {
    fontSize: 11, fontWeight: '800', color: '#4B5563',
    letterSpacing: 2, textAlign: 'center', marginBottom: 20,
  },

  // Button common
  btnShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 10,
  },
  btn: {
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  btnAdmin: {
    // overflow hidden clips the absoluteFill LinearGradient to the borderRadius
    overflow: 'hidden',
  },
  btnOutlined: {
    backgroundColor: '#161626',
    borderWidth: 1, borderColor: '#2D2D4E',
  },
  btnIconWrap: {
    width: 46, height: 46, borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center', justifyContent: 'center',
    marginRight: 14,
    // Prevent shrinking
    flexShrink: 0,
  },
  btnTextWrap: {
    // Take remaining space between icon and arrow
    flex: 1,
    justifyContent: 'center',
  },
  btnTitle: {
    fontSize: 16, fontWeight: '700', color: '#FFFFFF', marginBottom: 3,
  },
  btnSubtitle: {
    fontSize: 12, color: 'rgba(255,255,255,0.6)', lineHeight: 16,
  },
  btnArrow: {
    width: 34, height: 34, borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
    marginLeft: 10,
    // Prevent shrinking
    flexShrink: 0,
  },

  footnote: {
    textAlign: 'center', fontSize: 11,
    color: '#374151', marginTop: 24, lineHeight: 16,
  },
});

export default RoleSelectScreen;
