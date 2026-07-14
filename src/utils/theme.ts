// Central design token file — single source of truth for the app's visual language
export const Colors = {
  // Brand
  primary: '#7C3AED',       // vibrant violet
  primaryLight: '#A78BFA',
  primaryDark: '#5B21B6',
  accent: '#F59E0B',        // warm amber
  accentLight: '#FCD34D',

  // Surface
  background: '#0F0F1A',
  surface: '#1A1A2E',
  surfaceElevated: '#22223B',
  surfaceCard: '#1E1E35',

  // Text
  textPrimary: '#F9FAFB',
  textSecondary: '#9CA3AF',
  textMuted: '#6B7280',

  // Status
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',

  // Gradient stops
  gradientStart: '#7C3AED',
  gradientMid: '#9D4EDD',
  gradientEnd: '#C77DFF',

  // Misc
  border: '#2D2D4E',
  shadow: 'rgba(124, 58, 237, 0.25)',
  cardShadow: 'rgba(0,0,0,0.5)',
  white: '#FFFFFF',
  black: '#000000',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radius = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  full: 999,
};

export const FontSizes = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 22,
  xxl: 28,
  xxxl: 36,
};

export const Shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  glow: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
};
