/**
 * EmptyState
 * Centered icon + title + optional subtitle.
 * Used on: ShoeCatalogScreen, CartScreen, OrdersScreen, ShoeListScreen
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from './Icon';
import { Colors, Radii, Spacing, FontSizes } from '../theme';

interface EmptyStateProps {
  iconName: string;
  title: string;
  subtitle?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ iconName, title, subtitle }) => (
  <View style={s.wrap}>
    <View style={s.iconCircle}>
      <Icon name={iconName} size={48} color={Colors.textDisabled} />
    </View>
    <Text style={s.title}>{title}</Text>
    {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}
  </View>
);

const s = StyleSheet.create({
  wrap: { alignItems: 'center', paddingTop: 80, paddingHorizontal: Spacing.xl },
  iconCircle: {
    width: 96, height: 96, borderRadius: Radii.full,
    backgroundColor: Colors.surface,
    alignItems: 'center', justifyContent: 'center',
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: Spacing.lg,
  },
  subtitle: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default EmptyState;
