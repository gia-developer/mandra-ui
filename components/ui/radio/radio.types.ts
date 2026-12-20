import type { PressableProps } from 'react-native';

export type RadioProps = Omit<PressableProps, 'children' | 'disabled' | 'onPress'> & {
  checked: boolean;
  onSelect: () => void;
  disabled?: boolean;
  className?: string;
};
