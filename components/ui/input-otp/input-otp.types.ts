export type InputOtpProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  length?: number;
  error?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  accessibilityLabel?: string;
  className?: string;
};

export type OtpSlotState = 'empty' | 'active' | 'filled' | 'error';

export type OtpSlotProps = {
  digit?: string;
  state: OtpSlotState;
};
