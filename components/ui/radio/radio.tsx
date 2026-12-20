import { Pressable, View } from 'react-native';

import { CONTROL_HIT_SLOP } from '@/constants/touch';
import { cn } from '@/lib/utils';

import type { RadioProps } from './radio.types';
import { radioDotClassName, radioVariants } from './radio.variants';

export function Radio({ checked, onSelect, disabled = false, className, ...props }: RadioProps) {
  return (
    <Pressable
      role="radio"
      aria-checked={checked}
      aria-disabled={disabled}
      disabled={disabled}
      hitSlop={CONTROL_HIT_SLOP}
      onPress={onSelect}
      className={cn(radioVariants({ checked, disabled }), className)}
      {...props}>
      {checked ? <View className={radioDotClassName} /> : null}
    </Pressable>
  );
}
