import type { PressableProps } from 'react-native';

export type CheckboxProps = Omit<PressableProps, 'children' | 'disabled' | 'onPress'> & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  error?: boolean;
  className?: string;
};
