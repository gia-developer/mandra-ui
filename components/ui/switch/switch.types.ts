import type { PressableProps } from 'react-native';

export type SwitchProps = Omit<PressableProps, 'children' | 'disabled' | 'onPress'> & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
};
