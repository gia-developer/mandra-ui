import type { TextInputProps } from 'react-native';

export type TextareaProps = Omit<TextInputProps, 'editable' | 'multiline'> & {
  error?: boolean;
  disabled?: boolean;
  className?: string;
};
