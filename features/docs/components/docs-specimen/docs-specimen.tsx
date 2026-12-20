import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { useSpecimenTabs } from './docs-specimen.context';
import type { DocsSpecimenProps } from './docs-specimen.types';
import { docsSpecimenVariants } from './docs-specimen.variants';

export function DocsSpecimen({ label, children, fill = false, className }: DocsSpecimenProps) {
  const { activeLabel, showLabel } = useSpecimenTabs();

  if (activeLabel !== null && activeLabel !== label) {
    return null;
  }

  return (
    <View className={cn(docsSpecimenVariants({ fill }), className)}>
      {showLabel ? (
        <Text variant="xs-medium" tone="muted">
          {label}
        </Text>
      ) : null}
      {children}
    </View>
  );
}
