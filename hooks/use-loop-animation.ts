import { useEffect, useState } from 'react';
import { Animated, Easing, Platform } from 'react-native';

type LoopAnimationOptions = {
  duration: number;
  reverse?: boolean;
  enabled?: boolean;
};

export function useLoopAnimation({
  duration,
  reverse = false,
  enabled = true,
}: LoopAnimationOptions) {
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!enabled) {
      progress.setValue(0);
      return;
    }
    const useNativeDriver = Platform.OS !== 'web';
    const forward = Animated.timing(progress, {
      toValue: 1,
      duration,
      easing: reverse ? Easing.inOut(Easing.ease) : Easing.linear,
      useNativeDriver,
    });
    const sequence = reverse
      ? Animated.sequence([
          forward,
          Animated.timing(progress, {
            toValue: 0,
            duration,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver,
          }),
        ])
      : forward;
    const loop = Animated.loop(sequence);
    loop.start();
    return () => loop.stop();
  }, [duration, enabled, progress, reverse]);

  return progress;
}
