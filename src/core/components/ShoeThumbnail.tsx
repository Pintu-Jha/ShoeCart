/**
 * ShoeThumbnail
 * Dark rounded box with a shoe icon (or image).
 * Used in CartScreen rows and ShoeListScreen rows.
 *
 * Usage:
 *   <ShoeThumbnail size={58} />
 *   <ShoeThumbnail size={60} imageUri={shoe.imageUri} />
 */
import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Icon from './Icon';
import { Colors, Radii } from '../theme';

interface ShoeThumbnailProps {
  size?: number;
  imageUri?: string;
}

const ShoeThumbnail: React.FC<ShoeThumbnailProps> = ({ size = 58, imageUri }) => {
  const radius = size * 0.22;
  return (
    <View
      style={[
        s.box,
        { width: size, height: size, borderRadius: radius },
      ]}
    >
      {imageUri ? (
        <Image
          source={{ uri: imageUri }}
          style={{ width: size, height: size, borderRadius: radius }}
          resizeMode="cover"
        />
      ) : (
        <Icon name="directions-run" size={size * 0.48} color={Colors.textDisabled} />
      )}
    </View>
  );
};

const s = StyleSheet.create({
  box: {
    backgroundColor: Colors.surfaceHigh,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
});

export default ShoeThumbnail;
