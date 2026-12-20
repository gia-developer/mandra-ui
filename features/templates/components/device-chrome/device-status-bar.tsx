import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { useThemeColors } from '@/hooks/use-theme-colors';

import { DEVICE_STATUS_BAR_HEIGHT } from '../../constants/device-chrome';
import { useBatteryLevel } from '../../hooks/use-battery-level';
import { useDeviceClock } from '../../hooks/use-device-clock';
import { BatteryIcon, SignalIcon, WifiIcon } from './status-icons';

export function DeviceStatusBar() {
  const colors = useThemeColors();
  const time = useDeviceClock();
  const battery = useBatteryLevel();

  return (
    <View
      aria-hidden
      pointerEvents="none"
      className="absolute left-0 right-0 top-0 flex-row items-center"
      style={{ height: DEVICE_STATUS_BAR_HEIGHT }}>
      <View className="flex-1 items-center">
        <Text variant="base-medium">{time}</Text>
      </View>
      <View className="h-9 w-32 rounded-full bg-black" />
      <View className="flex-1 flex-row items-center justify-center gap-1.5">
        <SignalIcon color={colors.foreground} />
        <WifiIcon color={colors.foreground} />
        <BatteryIcon color={colors.foreground} level={battery} />
      </View>
    </View>
  );
}
