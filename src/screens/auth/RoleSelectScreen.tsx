import React from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Text } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { useAppDispatch } from '../../store/hooks';
import { setRole } from '../../store/slices/authSlice';
import { Colors, Spacing, Radius, FontSizes, Shadows } from '../../utils/theme';

const { width, height } = Dimensions.get('window');

const RoleSelectScreen = () => {
  const dispatch = useAppDispatch();

  return (
    <LinearGradient
      colors={[Colors.background, '#12122A', '#1A0A2E']}
      style={styles.gradient}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Decorative blobs */}
      <View style={styles.blobTopRight} />
      <View style={styles.blobBottomLeft} />

      <View style={styles.container}>
        {/* Hero area */}
        <View style={styles.heroSection}>
          <LinearGradient
            colors={[Colors.primaryDark, Colors.primary]}
            style={styles.logoCircle}
          >
            <Text style={styles.logoEmoji}>👟</Text>
          </LinearGradient>
          <Text style={styles.brand}>ShoeCart</Text>
          <Text style={styles.tagline}>Your premium sneaker destination</Text>
        </View>

        {/* Role cards */}
        <View style={styles.cardsSection}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => dispatch(setRole('Admin'))}
            style={styles.roleCardWrapper}
          >
            <LinearGradient
              colors={[Colors.primary, Colors.primaryDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.roleCard}
            >
              <View style={styles.roleIconWrap}>
                <Text style={styles.roleIcon}>🛠</Text>
              </View>
              <Text style={styles.roleTitle}>Admin</Text>
              <Text style={styles.roleDesc}>Manage inventory, add & edit shoes</Text>
              <View style={styles.roleArrow}>
                <Text style={styles.roleArrowText}>→</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => dispatch(setRole('User'))}
            style={styles.roleCardWrapper}
          >
            <View style={styles.roleCardOutlined}>
              <View style={[styles.roleIconWrap, styles.roleIconWrapAccent]}>
                <Text style={styles.roleIcon}>🛍</Text>
              </View>
              <Text style={styles.roleTitle}>Shopper</Text>
              <Text style={styles.roleDesc}>Browse catalog, cart & place orders</Text>
              <View style={styles.roleArrow}>
                <Text style={[styles.roleArrowText, { color: Colors.primaryLight }]}>→</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <Text style={styles.footnote}>⚠ Auth is mocked for this demo</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: height * 0.1,
    paddingBottom: Spacing.xl,
    justifyContent: 'space-between',
  },
  // Decorative
  blobTopRight: {
    position: 'absolute',
    top: -80,
    right: -80,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: Colors.primary,
    opacity: 0.12,
  },
  blobBottomLeft: {
    position: 'absolute',
    bottom: -100,
    left: -80,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: Colors.primaryLight,
    opacity: 0.08,
  },
  // Hero
  heroSection: { alignItems: 'center', marginBottom: Spacing.xl },
  logoCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
    ...Shadows.glow,
  },
  logoEmoji: { fontSize: 42 },
  brand: {
    fontSize: FontSizes.xxxl,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    letterSpacing: 0.2,
  },
  // Role cards
  cardsSection: { flex: 1, justifyContent: 'center', gap: Spacing.md },
  roleCardWrapper: { ...Shadows.card },
  roleCard: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  roleCardOutlined: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  roleIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  roleIconWrapAccent: { backgroundColor: 'rgba(124,58,237,0.2)' },
  roleIcon: { fontSize: 26 },
  roleTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 4,
  },
  roleDesc: {
    fontSize: FontSizes.sm,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 20,
  },
  roleArrow: {
    position: 'absolute',
    right: Spacing.lg,
    top: Spacing.lg,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleArrowText: { fontSize: 20, color: Colors.white, fontWeight: '700' },
  // Footnote
  footnote: {
    textAlign: 'center',
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    marginTop: Spacing.md,
  },
});

export default RoleSelectScreen;
