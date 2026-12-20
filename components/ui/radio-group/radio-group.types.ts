export type RadioGroupOption = {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
};

export type RadioGroupProps = {
  options: RadioGroupOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  accessibilityLabel?: string;
  className?: string;
};

export type RadioItemProps = RadioGroupOption & {
  checked: boolean;
  onSelect: () => void;
};
