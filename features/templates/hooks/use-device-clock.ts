import { useEffect, useState } from 'react';

import { DEVICE_CLOCK_TICK, DEVICE_PLACEHOLDER_TIME } from '../constants/device-chrome';
import { formatDeviceClock } from '../utils/clock';

export function useDeviceClock() {
  const [time, setTime] = useState(DEVICE_PLACEHOLDER_TIME);

  useEffect(() => {
    const update = () => setTime(formatDeviceClock(new Date()));
    const first = setTimeout(update, 0);
    const timer = setInterval(update, DEVICE_CLOCK_TICK);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  return time;
}
