import { View } from 'react-native';

import { cn } from '@/lib/utils';

import { PROGRESS_MAX, PROGRESS_MIN } from './progress.constants';
import type { ProgressProps } from './progress.types';
import { progressIndicatorVariants } from './progress.variants';

export function Progress({ value, variant, accessibilityLabel, className }: ProgressProps) {
  const clamped = Math.min(PROGRESS_MAX, Math.max(PROGRESS_MIN, value));

  return (
    <View
      role="progressbar"
      aria-label={accessibilityLabel}
      aria-valuemin={PROGRESS_MIN}
      aria-valuemax={PROGRESS_MAX}
      aria-valuenow={clamped}
      className={cn('h-2 w-full overflow-hidden rounded-full bg-accent', className)}>
      <View className={progressIndicatorVariants({ variant })} style={{ width: `${clamped}%` }} />
    </View>
  );
}
