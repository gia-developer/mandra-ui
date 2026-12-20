import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from '@/components/ui/text';

export function TemplateGroup({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <View className="w-full gap-2">
      {title ? (
        <Text variant="sm-medium" tone="muted">
          {title}
        </Text>
      ) : null}
      {children}
    </View>
  );
}
