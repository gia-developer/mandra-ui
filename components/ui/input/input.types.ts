import type { LucideIcon } from 'lucide-react-native';
import type { TextInputProps } from 'react-native';

export type InputSize = 'default' | 'lg';

export type InputProps = Omit<TextInputProps, 'editable'> & {
  size?: InputSize;
  error?: boolean;
  disabled?: boolean;
  leadingIcon?: LucideIcon;
  trailingIcon?: LucideIcon;
  className?: string;
  inputClassName?: string;
};
