import { View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Orb } from '@/components/ui/orb';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import {
  ALERT_DESCRIPTION_VARIANT,
  ALERT_ICON,
  ALERT_ICON_SIZE,
  ALERT_ORB_DIAMETER,
  ALERT_TITLE_VARIANT,
} from './alert.constants';
import type { AlertProps } from './alert.types';
import { alertAccentVariants, alertVariants } from './alert.variants';

export function Alert({
  variant = 'default',
  title,
  description,
  icon,
  action,
  className,
}: AlertProps) {
  const accent = alertAccentVariants({ variant });

  return (
    <View role="alert" className={cn(alertVariants({ variant }), className)}>
      {variant === 'agent' ? (
        <Orb size={ALERT_ORB_DIAMETER} glow={false} />
      ) : (
        <Icon as={icon ?? ALERT_ICON[variant]} size={ALERT_ICON_SIZE} className={accent} />
      )}
      <View className="flex-1 items-start gap-3">
        <View className="w-full gap-1">
          <Text variant={ALERT_TITLE_VARIANT} className={accent}>
            {title}
          </Text>
          {description ? <Text variant={ALERT_DESCRIPTION_VARIANT}>{description}</Text> : null}
        </View>
        {action ? (
          <Button variant="outline" size="sm" onPress={action.onPress}>
            {action.label}
          </Button>
        ) : null}
      </View>
    </View>
  );
}
