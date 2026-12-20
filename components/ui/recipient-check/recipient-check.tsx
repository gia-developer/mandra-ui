import { View } from 'react-native';

import { Avatar } from '@/components/ui/avatar';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import {
  RECIPIENT_ACCOUNT_VARIANT,
  RECIPIENT_NAME_VARIANT,
  RECIPIENT_RESULT_ICON,
  RECIPIENT_RESULT_ICON_SIZE,
  RECIPIENT_RESULT_VARIANT,
} from './recipient-check.constants';
import type { RecipientCheckProps } from './recipient-check.types';
import { recipientResultTextVariants, recipientResultVariants } from './recipient-check.variants';

export function RecipientCheck({
  name,
  account,
  initials,
  result,
  message,
  className,
}: RecipientCheckProps) {
  const accent = recipientResultTextVariants({ result });

  return (
    <View
      className={cn('w-full overflow-hidden rounded-2xl border border-border bg-card', className)}>
      <View className="w-full flex-row items-center gap-3 p-4">
        <Avatar type="initials" initials={initials} />
        <View className="flex-1 gap-0.5">
          <Text variant={RECIPIENT_NAME_VARIANT} className="text-card-foreground">
            {name}
          </Text>
          <Text variant={RECIPIENT_ACCOUNT_VARIANT} tone="muted">
            {account}
          </Text>
        </View>
      </View>
      <View role="status" aria-live="polite" className={recipientResultVariants({ result })}>
        <Icon
          as={RECIPIENT_RESULT_ICON[result]}
          size={RECIPIENT_RESULT_ICON_SIZE}
          className={accent}
          spinning={result === 'checking'}
        />
        <Text variant={RECIPIENT_RESULT_VARIANT} className={cn('flex-1', accent)}>
          {message}
        </Text>
      </View>
    </View>
  );
}
