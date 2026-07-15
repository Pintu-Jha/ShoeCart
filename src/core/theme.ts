/**
 * Design tokens — single source of truth.
 * Change a value here → updates everywhere.
 */

export const Colors = {
  // Backgrounds
  bg:            '#0F0F1A',
  surface:       '#1E1E35',
  surfaceHigh:   '#22223B',
  border:        '#2D2D4E',

  // Brand
  primary:       '#7C3AED',
  primaryDark:   '#5B21B6',
  primaryLight:  '#A78BFA',
  primaryMuted:  'rgba(124,58,237,0.18)',

  // Text
  textPrimary:   '#F9FAFB',
  textSecondary: '#9CA3AF',
  textMuted:     '#6B7280',
  textDisabled:  '#4B5563',

  // Semantic
  error:         '#EF4444',
  errorMuted:    'rgba(239,68,68,0.15)',
  white:         '#FFFFFF',
};

export const Radii = {
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  xxl:  28,
  full: 999,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const FontSizes = {
  xs:   10,
  sm:   12,
  md:   14,
  base: 15,
  lg:   16,
  xl:   18,
  xxl:  20,
  h2:   24,
  h1:   32,
};

export const Shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 6,
  },
  glow: {
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 10,
  },
};
