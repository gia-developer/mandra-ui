import { PortalHost } from '@rn-primitives/portal';
import { type ReactNode, useMemo } from 'react';
import { View } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';

import { DialogPortalProvider } from '@/components/organisms/dialog';

import { TEMPLATE_FRAME_INSETS } from '../../constants/template-layout';
import { TemplateNavProvider } from '../../context/template-nav.context';
import type { TemplateNav } from '../../types/templates.types';
import { DeviceHomeIndicator, DeviceStatusBar } from '../device-chrome';

const noop = () => {};

const STATIC_NAV: TemplateNav = { go: noop, goTo: noop, back: noop };

export function ScreenPreview({ name, children }: { name: string; children: ReactNode }) {
  const target = useMemo(() => ({ hostName: `preview-${name}` }), [name]);

  return (
    <SafeAreaInsetsContext.Provider value={TEMPLATE_FRAME_INSETS}>
      <TemplateNavProvider value={STATIC_NAV}>
        <DialogPortalProvider value={target}>
          <View className="flex-1">{children}</View>
          <DeviceStatusBar />
          <View pointerEvents="none" className="absolute inset-0">
            <PortalHost name={target.hostName} />
          </View>
          <DeviceHomeIndicator />
        </DialogPortalProvider>
      </TemplateNavProvider>
    </SafeAreaInsetsContext.Provider>
  );
}
