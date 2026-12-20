import { useCallback, useState } from 'react';

import { focusRingShadow } from '@/lib/focus-ring';
import type { ThemeToken } from '@/theme';

import { useThemeColors } from './use-theme-colors';

export function useFocusRing(token: ThemeToken) {
  const colors = useThemeColors();
  const [focused, setFocused] = useState(false);

  const onFocus = useCallback(() => setFocused(true), []);
  const onBlur = useCallback(() => setFocused(false), []);

  const ringStyle = focused
    ? { boxShadow: focusRingShadow(colors.ringOffset, colors[token]) }
    : undefined;

  return { focused, onFocus, onBlur, ringStyle };
}
