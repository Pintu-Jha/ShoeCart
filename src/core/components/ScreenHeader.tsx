/**
 * ScreenHeader
 * Reusable header row used on every screen.
 *
 * Props:
 *  - title        Main heading text
 *  - onBack       If provided, renders a back/left icon button
 *  - right        Optional right-side element (badge, button, etc.)
 *  - paddingTop   Injected by the screen from useSafeAreaInsets
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from './Icon';
import { Colors, Radii, Spacing, FontSizes } from '../theme';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  backIconName?: string;
  right?: React.ReactNode;
  paddingTop: number;
}

const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  onBack,
  backIconName,
  right,
  paddingTop,
}) => (
  <View style={[s.header, { paddingTop }]}>
    {/* Left: back button */}
    {onBack && (
      <TouchableOpacity onPress={onBack} style={s.iconBtn}>
        <Icon name={backIconName || "arrow-back"} size={22} color={Colors.textPrimary} />
      </TouchableOpacity>
    )}

    {/* Center: title */}
    <View style={s.textWrap}>
      {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}
      <Text style={s.title}>{title}</Text>
    </View>

    {/* Right: custom slot */}
    {right ? <View style={s.right}>{right}</View> : null}
  </View>
);

const s = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.bg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  iconBtn: {
    width: 38, height: 38, borderRadius: Radii.full,
    backgroundColor: Colors.surfaceHigh,
    alignItems: 'center', justifyContent: 'center',
    marginRight: Spacing.md,
    flexShrink: 0,
  },
  textWrap: { flex: 1 },
  subtitle: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    marginBottom: 1,
  },
  title: {
    fontSize: FontSizes.xxl,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  right: { marginLeft: Spacing.sm },
});

export default ScreenHeader;
