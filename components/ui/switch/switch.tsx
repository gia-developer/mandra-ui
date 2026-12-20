import { Animated, Pressable, View } from 'react-native';

import { CONTROL_HIT_SLOP } from '@/constants/touch';
import { useToggleAnimation } from '@/hooks/use-toggle-animation';
import { cn } from '@/lib/utils';

import { SWITCH_THUMB_TRAVEL } from './switch.constants';
import type { SwitchProps } from './switch.types';
import { switchThumbVariants, switchTrackVariants } from './switch.variants';

export function Switch({
  checked,
  onCheckedChange,
  disabled = false,
  className,
  ...props
}: SwitchProps) {
  const progress = useToggleAnimation(checked);
  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, SWITCH_THUMB_TRAVEL],
  });

  return (
    <Pressable
      role="switch"
      aria-checked={checked}
      aria-disabled={disabled}
      disabled={disabled}
      hitSlop={CONTROL_HIT_SLOP}
      onPress={() => onCheckedChange(!checked)}
      className={cn(switchTrackVariants({ checked, disabled }), className)}
      {...props}>
      <Animated.View style={{ transform: [{ translateX }] }}>
        <View className={switchThumbVariants({ checked })} />
      </Animated.View>
    </Pressable>
  );
}
