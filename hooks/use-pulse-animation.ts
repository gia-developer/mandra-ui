import { MOTION_DURATION } from '@/constants/motion';

import { useLoopAnimation } from './use-loop-animation';

export function usePulseAnimation(enabled = true) {
  const progress = useLoopAnimation({ duration: MOTION_DURATION.pulse, reverse: true, enabled });
  return progress.interpolate({ inputRange: [0, 1], outputRange: [1, 0.5] });
}
