/**
 * SizeChip
 * Square size selector used on ShoeDetailScreen and ShoeFormScreen.
 *
 * Usage:
 *   <SizeChip size={9} active={selected === 9} onPress={() => setSelected(9)} />
 *   <SizeChip size={9} />   ← display-only (no onPress)
 */
import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Colors, Radii, Shadows } from '../theme';

interface SizeChipProps {
  size: number;
  active?: boolean;
  onPress?: () => void;
}

const SizeChip: React.FC<SizeChipProps> = ({ size, active = false, onPress }) => {
  const chip = (
    <View style={[s.box, active && s.boxActive]}>
      <Text style={[s.txt, active && s.txtActive]}>{size}</Text>
    </View>
  );

  if (!onPress) return chip;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.75}>
      {chip}
    </TouchableOpacity>
  );
};

const s = StyleSheet.create({
  box: {
    width: 52, height: 52,
    borderRadius: Radii.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginBottom: 10,
  },
  boxActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
    ...Shadows.glow,
  },
  txt: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  txtActive: {
    color: Colors.white,
    fontWeight: '800',
  },
});

export default SizeChip;
