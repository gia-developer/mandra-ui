import { PortalHost } from '@rn-primitives/portal';
import { useMemo } from 'react';
import { View } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';

import { DialogPortalProvider } from '@/components/organisms/dialog';

import { DEVICE_BEZEL, DEVICE_RADIUS, DEVICE_SIDE_BUTTONS } from '../../constants/device-chrome';
import {
  TEMPLATE_DEVICE_HEIGHT,
  TEMPLATE_DEVICE_WIDTH,
  TEMPLATE_FRAME_INSETS,
  TEMPLATE_SCREEN_HEIGHT,
  TEMPLATE_SCREEN_WIDTH,
} from '../../constants/template-layout';
import { DeviceHomeIndicator, DeviceStatusBar } from '../device-chrome';
import type { PhoneFrameProps } from './phone-frame.types';

const SCREEN_SIZE = { width: TEMPLATE_SCREEN_WIDTH, height: TEMPLATE_SCREEN_HEIGHT };
const DEVICE_SIZE = { width: TEMPLATE_DEVICE_WIDTH, height: TEMPLATE_DEVICE_HEIGHT };

export function PhoneFrame({ portalName, scale = 1, children }: PhoneFrameProps) {
  const target = useMemo(() => ({ hostName: portalName }), [portalName]);

  return (
    <View style={{ width: TEMPLATE_DEVICE_WIDTH * scale, height: TEMPLATE_DEVICE_HEIGHT * scale }}>
      <View style={[DEVICE_SIZE, { transform: [{ scale }], transformOrigin: 'top left' }]}>
        {DEVICE_SIDE_BUTTONS.map((button) => (
          <View
            key={`${button.side}-${button.top}`}
            aria-hidden
            className="absolute w-[3px] rounded-full bg-black"
            style={{
              top: button.top,
              height: button.height,
              [button.side]: -2,
            }}
          />
        ))}
        <View
          className="flex-1 border border-border bg-black"
          style={{ borderRadius: DEVICE_RADIUS, padding: DEVICE_BEZEL - 1 }}>
          <View
            className="overflow-hidden bg-background"
            style={[SCREEN_SIZE, { borderRadius: DEVICE_RADIUS - DEVICE_BEZEL }]}>
            <SafeAreaInsetsContext.Provider value={TEMPLATE_FRAME_INSETS}>
              <DialogPortalProvider value={target}>
                <View style={SCREEN_SIZE}>{children}</View>
                <DeviceStatusBar />
                <View pointerEvents="box-none" className="absolute inset-0">
                  <PortalHost name={portalName} />
                </View>
                <DeviceHomeIndicator />
              </DialogPortalProvider>
            </SafeAreaInsetsContext.Provider>
          </View>
        </View>
      </View>
    </View>
  );
}
