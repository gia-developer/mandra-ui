import { Animated, View } from 'react-native';

import { usePulseAnimation } from '@/hooks/use-pulse-animation';
import { cn } from '@/lib/utils';

import type { SkeletonProps } from './skeleton.types';
import { skeletonVariants } from './skeleton.variants';

export function Skeleton({ shape, animated = true, className, ...props }: SkeletonProps) {
  const opacity = usePulseAnimation(animated);

  return (
    <Animated.View aria-hidden style={{ opacity }}>
      <View className={cn(skeletonVariants({ shape }), className)} {...props} />
    </Animated.View>
  );
}
