export type AmountDisplaySize = 'default' | 'lg';

export type AmountDisplayAlign = 'left' | 'center';

export type AmountDisplayProps = {
  label: string;
  whole: string;
  decimals?: string;
  size?: AmountDisplaySize;
  align?: AmountDisplayAlign;
  showToggle?: boolean;
  hidden?: boolean;
  defaultHidden?: boolean;
  onHiddenChange?: (hidden: boolean) => void;
  className?: string;
};
