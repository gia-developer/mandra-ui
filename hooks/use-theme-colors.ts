import { THEME } from '@/theme';

import { useThemeMode } from './use-theme-mode';

export function useThemeColors() {
  const { mode } = useThemeMode();
  return THEME[mode];
}
