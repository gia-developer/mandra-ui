import { PortalHost } from '@rn-primitives/portal';
import { useMemo } from 'react';
import { View } from 'react-native';

import { DialogPortalProvider } from '@/components/organisms/dialog';

import type { PreviewPortalHostProps } from './preview-portal-host.types';

export function PreviewPortalHost({ name, children }: PreviewPortalHostProps) {
  const target = useMemo(() => ({ hostName: name }), [name]);

  return (
    <DialogPortalProvider value={target}>
      {children}
      <View pointerEvents="box-none" className="absolute inset-0">
        <PortalHost name={name} />
      </View>
    </DialogPortalProvider>
  );
}
