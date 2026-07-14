/**
 * AppButton
 * Two variants: 'primary' (purple gradient) | 'outlined' (dark border)
 *
 * Usage:
 *   <AppButton label="Add to Cart" onPress={...} />
 *   <AppButton label="Cancel" variant="outlined" onPress={...} />
 *   <AppButton label="Loading..." disabled />
 */
import React from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from './Icon';
import { Colors, Radii, Spacing, FontSizes, Shadows } from '../utils/theme';

interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'outlined';
  iconName?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

const AppButton: React.FC<AppButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  iconName,
  disabled = false,
  style,
}) => {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.85}
      style={[isPrimary ? s.shadowPrimary : s.shadowOutlined, style]}
    >
      <View style={[s.btn, disabled && s.btnDisabled, !isPrimary && s.btnOutlined]}>
        {/* Gradient background for primary (absoluteFill pattern so flex works) */}
        {isPrimary && !disabled && (
          <LinearGradient
            colors={[Colors.primaryDark, Colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[StyleSheet.absoluteFill, { borderRadius: Radii.lg }]}
          />
        )}
        {iconName && (
          <Icon
            name={iconName}
            size={20}
            color={disabled ? Colors.textDisabled : Colors.white}
            style={{ marginRight: Spacing.sm }}
          />
        )}
        <Text style={[s.label, disabled && s.labelDisabled]}>
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const s = StyleSheet.create({
  shadowPrimary: { ...Shadows.glow },
  shadowOutlined: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  btn: {
    borderRadius: Radii.lg,
    minHeight: 54,
    paddingHorizontal: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
  },
  btnDisabled: {
    backgroundColor: Colors.surfaceHigh,
    ...Shadows.card,
    shadowOpacity: 0,
    elevation: 0,
  },
  btnOutlined: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  label: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.white,
  },
  labelDisabled: {
    color: Colors.textDisabled,
  },
});

export default AppButton;
