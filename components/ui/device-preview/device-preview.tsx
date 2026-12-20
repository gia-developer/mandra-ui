import { View } from 'react-native';

import {
  DEVICE_PREVIEW_HEIGHT,
  DEVICE_PREVIEW_SCALE,
  DEVICE_PREVIEW_SCREEN,
} from './device-preview.constants';
import type { DevicePreviewProps } from './device-preview.types';

const SCREEN = {
  width: DEVICE_PREVIEW_SCREEN.width * DEVICE_PREVIEW_SCALE,
  height: DEVICE_PREVIEW_SCREEN.height * DEVICE_PREVIEW_SCALE,
};

export function DevicePreview({ children, height = DEVICE_PREVIEW_HEIGHT }: DevicePreviewProps) {
  return (
    <View
      aria-hidden
      pointerEvents="none"
      className="w-full items-center overflow-hidden pt-2"
      style={{ height }}>
      <View className="rounded-3xl border border-border bg-card p-2">
        <View className="overflow-hidden rounded-2xl bg-background" style={SCREEN}>
          <View
            style={[
              DEVICE_PREVIEW_SCREEN,
              { transform: [{ scale: DEVICE_PREVIEW_SCALE }], transformOrigin: 'top left' },
            ]}>
            {children}
          </View>
        </View>
      </View>
    </View>
  );
}
