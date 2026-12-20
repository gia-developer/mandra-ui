import { View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import {
  STATE_MESSAGE_DESCRIPTION_VARIANT,
  STATE_MESSAGE_ICON,
  STATE_MESSAGE_ICON_SIZE,
  STATE_MESSAGE_TITLE_VARIANT,
} from './state-message.constants';
import type { StateMessageProps } from './state-message.types';
import { stateMessageIconVariants } from './state-message.variants';

export function StateMessage({
  variant,
  title,
  description,
  primaryAction,
  secondaryAction,
  className,
}: StateMessageProps) {
  const { icon, tone } = STATE_MESSAGE_ICON[variant];

  return (
    <View className={cn('w-full items-center gap-6 py-8', className)}>
      <View className={stateMessageIconVariants({ variant })}>
        <Icon as={icon} size={STATE_MESSAGE_ICON_SIZE} tone={tone} />
      </View>
      <View className="w-full items-center gap-2">
        <Text variant={STATE_MESSAGE_TITLE_VARIANT} role="heading" className="text-center">
          {title}
        </Text>
        {description ? (
          <Text variant={STATE_MESSAGE_DESCRIPTION_VARIANT} tone="muted" className="text-center">
            {description}
          </Text>
        ) : null}
      </View>
      {primaryAction || secondaryAction ? (
        <View className="w-full gap-3">
          {primaryAction ? (
            <Button size="lg" onPress={primaryAction.onPress}>
              {primaryAction.label}
            </Button>
          ) : null}
          {secondaryAction ? (
            <Button size="lg" variant="ghost" onPress={secondaryAction.onPress}>
              {secondaryAction.label}
            </Button>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}
