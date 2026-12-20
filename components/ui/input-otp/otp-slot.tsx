import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { useThemeColors } from '@/hooks/use-theme-colors';
import { focusRingShadow } from '@/lib/focus-ring';

import { OTP_DIGIT_VARIANT } from './input-otp.constants';
import type { OtpSlotProps } from './input-otp.types';
import { otpCaretClassName, otpSlotVariants } from './input-otp.variants';

export function OtpSlot({ digit, state }: OtpSlotProps) {
  const colors = useThemeColors();

  return (
    <View
      className={otpSlotVariants({ state })}
      style={
        state === 'active'
          ? { boxShadow: focusRingShadow(colors.ringOffset, colors.ring) }
          : undefined
      }>
      {digit ? <Text variant={OTP_DIGIT_VARIANT}>{digit}</Text> : null}
      {state === 'active' ? <View className={otpCaretClassName} /> : null}
    </View>
  );
}
