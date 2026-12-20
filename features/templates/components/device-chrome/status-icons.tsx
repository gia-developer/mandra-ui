import Svg, { Circle, Path, Rect } from 'react-native-svg';

import {
  DEVICE_BATTERY,
  DEVICE_SIGNAL_BARS,
  DEVICE_WIFI_PATHS,
} from '../../constants/device-chrome';

export function SignalIcon({ color }: { color: string }) {
  return (
    <Svg width={18} height={12} viewBox="0 0 18 12">
      {DEVICE_SIGNAL_BARS.map((bar) => (
        <Rect key={bar.x} x={bar.x} y={bar.y} width={3} height={bar.height} rx={1} fill={color} />
      ))}
    </Svg>
  );
}

export function WifiIcon({ color }: { color: string }) {
  return (
    <Svg width={18} height={13} viewBox="0 0 18 13">
      <Path
        d={DEVICE_WIFI_PATHS.outer}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d={DEVICE_WIFI_PATHS.inner}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        fill="none"
      />
      <Circle {...DEVICE_WIFI_PATHS.dot} fill={color} />
    </Svg>
  );
}

export function BatteryIcon({ color, level }: { color: string; level: number }) {
  const { body, level: fill, cap } = DEVICE_BATTERY;
  return (
    <Svg width={27} height={13} viewBox="0 0 27 13">
      <Rect
        x={body.x}
        y={body.y}
        width={body.width}
        height={body.height}
        rx={body.radius}
        stroke={color}
        strokeWidth={1}
        fill="none"
        opacity={0.5}
      />
      <Rect
        x={fill.x}
        y={fill.y}
        width={Math.max(fill.height / 2, fill.width * level)}
        height={fill.height}
        rx={fill.radius}
        fill={color}
      />
      <Rect
        x={cap.x}
        y={cap.y}
        width={cap.width}
        height={cap.height}
        rx={cap.radius}
        fill={color}
        opacity={0.5}
      />
    </Svg>
  );
}
