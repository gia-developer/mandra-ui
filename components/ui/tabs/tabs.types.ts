export type TabsOption = {
  value: string;
  label: string;
};

export type TabsProps = {
  options: TabsOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  accessibilityLabel?: string;
  scrollable?: boolean;
  className?: string;
};
