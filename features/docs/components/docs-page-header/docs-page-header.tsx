import { View } from 'react-native';

import { Text } from '@/components/ui/text';

import type { DocsPageHeaderProps } from './docs-page-header.types';

export function DocsPageHeader({ title, description, eyebrow }: DocsPageHeaderProps) {
  return (
    <View className="gap-3">
      {eyebrow ? (
        <Text variant="sm-medium" tone="primary">
          {eyebrow}
        </Text>
      ) : null}
      <Text variant="3xl-semibold" role="heading" aria-level={1} className="md:text-4xl">
        {title}
      </Text>
      <Text variant="base-normal" tone="muted" className="md:text-lg">
        {description}
      </Text>
    </View>
  );
}
