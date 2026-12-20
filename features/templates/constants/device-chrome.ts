export const DEVICE_BEZEL = 12;

export const DEVICE_RADIUS = 56;

export const DEVICE_STATUS_BAR_HEIGHT = 56;

export const DEVICE_HOME_INDICATOR_HEIGHT = 32;

export const DEVICE_PLACEHOLDER_TIME = '9:41';

export const DEVICE_CLOCK_TICK = 15000;

export const DEVICE_BATTERY_FULL = 1;

export const DEVICE_SIGNAL_BARS = [
  { x: 0, y: 8, height: 4 },
  { x: 5, y: 5.5, height: 6.5 },
  { x: 10, y: 3, height: 9 },
  { x: 15, y: 0, height: 12 },
];

export const DEVICE_WIFI_PATHS = {
  outer:
    'M1.5 4.6C2.48 3.61 3.65 2.83 4.94 2.3C6.23 1.76 7.61 1.49 9 1.49C10.39 1.49 11.77 1.76 13.06 2.3C14.35 2.83 15.52 3.61 16.5 4.6',
  inner:
    'M4.4 7.6C5 6.99 5.72 6.51 6.51 6.19C7.3 5.86 8.15 5.69 9 5.69C9.85 5.69 10.7 5.86 11.49 6.19C12.28 6.51 13 6.99 13.6 7.6',
  dot: { cx: 9, cy: 10.8, r: 1.6 },
};

export const DEVICE_BATTERY = {
  body: { x: 0.5, y: 0.5, width: 23.5, height: 12, radius: 3.8 },
  level: { x: 2, y: 2, width: 20.5, height: 9, radius: 2.4 },
  cap: { x: 25.3, y: 4.4, width: 1.7, height: 4.2, radius: 0.85 },
};

export const DEVICE_SIDE_BUTTONS = [
  { side: 'left', top: 120, height: 32 },
  { side: 'left', top: 180, height: 60 },
  { side: 'left', top: 252, height: 60 },
  { side: 'right', top: 200, height: 96 },
] as const;
