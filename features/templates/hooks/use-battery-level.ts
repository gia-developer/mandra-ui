import { useEffect, useState } from 'react';

import { DEVICE_BATTERY_FULL } from '../constants/device-chrome';

type BatteryManagerLike = EventTarget & { level: number };

type NavigatorWithBattery = Navigator & { getBattery?: () => Promise<BatteryManagerLike> };

export function useBatteryLevel() {
  const [level, setLevel] = useState(DEVICE_BATTERY_FULL);

  useEffect(() => {
    const nav = globalThis.navigator as NavigatorWithBattery | undefined;
    if (!nav?.getBattery) return;
    let battery: BatteryManagerLike | null = null;
    let active = true;
    const update = () => {
      if (battery && active) setLevel(battery.level);
    };
    nav
      .getBattery()
      .then((manager) => {
        battery = manager;
        update();
        manager.addEventListener('levelchange', update);
      })
      .catch(() => undefined);
    return () => {
      active = false;
      battery?.removeEventListener('levelchange', update);
    };
  }, []);

  return level;
}
