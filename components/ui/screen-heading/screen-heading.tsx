import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import {
  SCREEN_HEADING_DESCRIPTION_VARIANT,
  SCREEN_HEADING_TITLE_VARIANT,
} from './screen-heading.constants';
import type { ScreenHeadingProps } from './screen-heading.types';

export function ScreenHeading({ title, description, className }: ScreenHeadingProps) {
  return (
    <View className={cn('w-full gap-2', className)}>
      <Text variant={SCREEN_HEADING_TITLE_VARIANT} role="heading" aria-level={1}>
        {title}
      </Text>
      {description ? (
        <Text variant={SCREEN_HEADING_DESCRIPTION_VARIANT} tone="muted">
          {description}
        </Text>
      ) : null}
    </View>
  );
}
