import { DarkTheme, DefaultTheme, type Theme } from 'expo-router/react-navigation';

import { THEME, type ThemeMode } from './generated/colors';

const navigationColors = (mode: ThemeMode): Theme['colors'] => ({
  background: THEME[mode].background,
  border: THEME[mode].border,
  card: THEME[mode].card,
  notification: THEME[mode].destructive,
  primary: THEME[mode].primary,
  text: THEME[mode].foreground,
});

export const NAV_THEME: Record<ThemeMode, Theme> = {
  light: { ...DefaultTheme, colors: navigationColors('light') },
  dark: { ...DarkTheme, colors: navigationColors('dark') },
};
