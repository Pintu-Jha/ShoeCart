/**
 * BadgePill
 * Small pill/badge with a count. Used for cart count badge and order/item counts.
 *
 * Usage:
 *   <BadgePill count={3} />                     ← purple filled
 *   <BadgePill count={5} variant="muted" />     ← dark with purple text
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radii, FontSizes } from '../theme';

interface BadgePillProps {
  count: number;
  variant?: 'filled' | 'muted';
}

const BadgePill: React.FC<BadgePillProps> = ({ count, variant = 'filled' }) => (
  <View style={[s.pill, variant === 'muted' && s.pillMuted]}>
    <Text style={[s.txt, variant === 'muted' && s.txtMuted]}>{count}</Text>
  </View>
);

const s = StyleSheet.create({
  pill: {
    backgroundColor: Colors.primary,
    borderRadius: Radii.full,
    minWidth: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 7,
  },
  pillMuted: {
    backgroundColor: Colors.surfaceHigh,
  },
  txt: {
    fontSize: FontSizes.sm,
    fontWeight: '800',
    color: Colors.white,
  },
  txtMuted: {
    color: Colors.primaryLight,
  },
});

export default BadgePill;
