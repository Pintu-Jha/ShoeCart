import { MD3DarkTheme } from 'react-native-paper';
import { Colors } from '../utils/theme';

export const paperTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: Colors.primary,
    primaryContainer: Colors.primaryDark,
    secondary: Colors.accent,
    secondaryContainer: '#78350F',
    background: Colors.background,
    surface: Colors.surface,
    surfaceVariant: Colors.surfaceElevated,
    onPrimary: Colors.white,
    onSecondary: Colors.white,
    onBackground: Colors.textPrimary,
    onSurface: Colors.textPrimary,
    onSurfaceVariant: Colors.textSecondary,
    outline: Colors.border,
    error: Colors.error,
  },
};
