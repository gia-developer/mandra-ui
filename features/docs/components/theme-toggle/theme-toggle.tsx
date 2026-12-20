import { Moon, Sun } from 'lucide-react-native';

import { useThemeMode } from '@/hooks/use-theme-mode';

import { DOCS_LABELS } from '../../constants/docs-content';
import { IconButton } from '../icon-button';

export function ThemeToggle() {
  const { mode, toggleMode } = useThemeMode();
  const isDark = mode === 'dark';

  return (
    <IconButton
      icon={isDark ? Sun : Moon}
      label={isDark ? DOCS_LABELS.switchToLight : DOCS_LABELS.switchToDark}
      onPress={toggleMode}
    />
  );
}
