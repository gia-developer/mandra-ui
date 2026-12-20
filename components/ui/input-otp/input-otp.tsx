import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { NO_AUTOFILL_PROPS } from '@/constants/input';
import { useControllableState } from '@/hooks/use-controllable-state';
import { cn } from '@/lib/utils';

import { OTP_DEFAULT_LENGTH } from './input-otp.constants';
import type { InputOtpProps } from './input-otp.types';
import { otpSlotState, sanitizeOtp } from './input-otp.utils';
import { OtpSlot } from './otp-slot';

export function InputOtp({
  value,
  defaultValue = '',
  onValueChange,
  onComplete,
  length = OTP_DEFAULT_LENGTH,
  error = false,
  disabled = false,
  autoFocus = false,
  accessibilityLabel,
  className,
}: InputOtpProps) {
  const [focused, setFocused] = useState(false);
  const [code, setCode] = useControllableState({ value, defaultValue, onChange: onValueChange });

  const handleChange = (text: string) => {
    const next = sanitizeOtp(text, length);
    setCode(next);
    if (next.length === length) {
      onComplete?.(next);
    }
  };

  return (
    <View className={cn('w-full flex-row gap-2', disabled && 'opacity-50', className)}>
      {Array.from({ length }, (_, index) => (
        <OtpSlot
          key={index}
          digit={code[index]}
          state={otpSlotState({ index, value: code, focused, error, length })}
        />
      ))}
      <TextInput
        value={code}
        onChangeText={handleChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        editable={!disabled}
        autoFocus={autoFocus}
        maxLength={length}
        keyboardType="number-pad"
        inputMode="numeric"
        {...NO_AUTOFILL_PROPS}
        caretHidden
        aria-label={accessibilityLabel}
        aria-invalid={error}
        style={[StyleSheet.absoluteFill, { opacity: 0 }]}
      />
    </View>
  );
}
