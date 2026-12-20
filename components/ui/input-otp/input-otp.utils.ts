import { OTP_DIGITS_ONLY } from './input-otp.constants';
import type { OtpSlotState } from './input-otp.types';

export const sanitizeOtp = (value: string, length: number) =>
  value.replace(OTP_DIGITS_ONLY, '').slice(0, length);

export const otpSlotState = ({
  index,
  value,
  focused,
  error,
  length,
}: {
  index: number;
  value: string;
  focused: boolean;
  error: boolean;
  length: number;
}): OtpSlotState => {
  if (error) return 'error';
  const activeIndex = Math.min(value.length, length - 1);
  if (focused && index === activeIndex && value.length < length) return 'active';
  return index < value.length ? 'filled' : 'empty';
};
