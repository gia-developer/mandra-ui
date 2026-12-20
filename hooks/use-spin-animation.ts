import { MOTION_DURATION } from '@/constants/motion';

import { useLoopAnimation } from './use-loop-animation';

export function useSpinAnimation(enabled = true) {
  const progress = useLoopAnimation({ duration: MOTION_DURATION.spin, enabled });
  return progress.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
}
