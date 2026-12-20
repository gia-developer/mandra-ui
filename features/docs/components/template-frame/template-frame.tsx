import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { PhoneFrame, TEMPLATE_DEVICE_WIDTH, TemplateNavProvider } from '@/features/templates';

import type { TemplateFrameProps } from './template-frame.types';

export function TemplateFrame({ flow, screen, nav }: TemplateFrameProps) {
  const { Component } = screen;

  return (
    <View className="gap-3" style={{ width: TEMPLATE_DEVICE_WIDTH }}>
      <View className="flex-row items-baseline gap-2">
        <Text variant="sm-medium" tone="muted">
          {screen.number}
        </Text>
        <Text variant="sm-medium" numberOfLines={1} className="flex-1">
          {screen.title}
        </Text>
      </View>
      <PhoneFrame portalName={`template-${flow}-${screen.slug}`}>
        <TemplateNavProvider value={nav}>
          <Component />
        </TemplateNavProvider>
      </PhoneFrame>
    </View>
  );
}
