import type { InputProps } from '@/components/ui/input';

export type FieldProps = Omit<InputProps, 'error' | 'disabled'> & {
  label: string;
  message?: string;
  error?: boolean;
  disabled?: boolean;
  required?: boolean;
  fieldClassName?: string;
  id?: string;
};
