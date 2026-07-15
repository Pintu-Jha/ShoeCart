/**
 * PricePill
 * Purple pill badge showing a price. Used on catalog cards, detail screen, admin list.
 *
 * Usage:
 *   <PricePill price={149} />
 *   <PricePill price={149} large />    ← larger text on detail screen
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radii, FontSizes } from '../theme';

import { formatPrice } from '../utils';

interface PricePillProps {
  price: number;
  large?: boolean;
}

const PricePill: React.FC<PricePillProps> = ({ price, large = false }) => (
  <View style={[s.pill, large && s.pillLarge]}>
    <Text style={[s.text, large && s.textLarge]}>{formatPrice(price)}</Text>
  </View>
);

const s = StyleSheet.create({
  pill: {
    backgroundColor: Colors.primary,
    borderRadius: Radii.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  pillLarge: {
    paddingHorizontal: 16,
    paddingVertical: 7,
  },
  text: {
    fontSize: FontSizes.xs,
    fontWeight: '800',
    color: Colors.white,
  },
  textLarge: {
    fontSize: FontSizes.h2,
  },
});

export default PricePill;
