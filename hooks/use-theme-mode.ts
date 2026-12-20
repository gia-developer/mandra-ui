import { colorScheme, useColorScheme } from 'nativewind';
import { useCallback, useEffect } from 'react';

import {
  DEFAULT_THEME_MODE,
  readStoredTheme,
  readSystemTheme,
  storeTheme,
  type ThemeMode,
} from '@/theme';

import { useIsHydrated } from './use-is-hydrated';

export function useThemeMode() {
  const { colorScheme: current, setColorScheme } = useColorScheme();
  const isHydrated = useIsHydrated();
  const mode: ThemeMode = isHydrated ? (current ?? DEFAULT_THEME_MODE) : DEFAULT_THEME_MODE;

  const setMode = useCallback(
    (next: ThemeMode) => {
      setColorScheme(next);
      storeTheme(next);
    },
    [setColorScheme]
  );

  const toggleMode = useCallback(() => {
    setMode(mode === 'dark' ? 'light' : 'dark');
  }, [mode, setMode]);

  return { mode, setMode, toggleMode };
}

export function useInitialThemeMode(fallback: ThemeMode = DEFAULT_THEME_MODE) {
  useEffect(() => {
    colorScheme.set(readStoredTheme() ?? readSystemTheme() ?? fallback);
  }, [fallback]);
}
