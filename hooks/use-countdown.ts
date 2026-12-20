import { useEffect, useState } from 'react';

const TICK_MS = 1000;

export function useCountdown(totalSeconds: number, running = true) {
  const [remaining, setRemaining] = useState(totalSeconds);

  useEffect(() => {
    if (!running) {
      return;
    }
    const timer = setInterval(() => {
      setRemaining((current) => Math.max(0, current - 1));
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [running]);

  return remaining;
}
