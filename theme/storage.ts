import { Appearance, Platform } from 'react-native';

import { THEME, type ThemeMode } from './generated/colors';

export const THEME_STORAGE_KEY = 'mandra-ui-theme';

const isThemeMode = (value: unknown): value is ThemeMode =>
  typeof value === 'string' && value in THEME;

export function readStoredTheme(): ThemeMode | null {
  if (Platform.OS !== 'web') return null;
  try {
    const value = globalThis.localStorage?.getItem(THEME_STORAGE_KEY);
    return isThemeMode(value) ? value : null;
  } catch {
    return null;
  }
}

export function storeTheme(mode: ThemeMode) {
  if (Platform.OS !== 'web') return;
  try {
    globalThis.localStorage?.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    return;
  }
}

export function readSystemTheme(): ThemeMode | null {
  const scheme = Appearance.getColorScheme();
  return isThemeMode(scheme) ? scheme : null;
}

export const THEME_BOOT_SCRIPT = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var m=s==='light'||s==='dark'?s:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');var r=document.documentElement;r.classList.toggle('dark',m==='dark');r.style.colorScheme=m;}catch(e){document.documentElement.classList.add('dark');}})();`;
