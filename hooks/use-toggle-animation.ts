import { useEffect, useState } from 'react';
import { Animated, Easing, Platform } from 'react-native';

import { MOTION_DURATION } from '@/constants/motion';

export function useToggleAnimation(active: boolean) {
  const [progress] = useState(() => new Animated.Value(active ? 1 : 0));

  useEffect(() => {
    Animated.timing(progress, {
      toValue: active ? 1 : 0,
      duration: MOTION_DURATION.base,
      easing: Easing.out(Easing.ease),
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, [active, progress]);

  return progress;
}
