export type SelectOption = {
  value: string;
  label: string;
};

export type SelectProps = {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder: string;
  error?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
};
