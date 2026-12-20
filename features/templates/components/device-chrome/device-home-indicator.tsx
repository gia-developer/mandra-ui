import { View } from 'react-native';

import { DEVICE_HOME_INDICATOR_HEIGHT } from '../../constants/device-chrome';

export function DeviceHomeIndicator() {
  return (
    <View
      aria-hidden
      pointerEvents="none"
      className="absolute bottom-0 left-0 right-0 items-center justify-end pb-2"
      style={{ height: DEVICE_HOME_INDICATOR_HEIGHT }}>
      <View className="h-1 w-36 rounded-full bg-foreground" />
    </View>
  );
}
