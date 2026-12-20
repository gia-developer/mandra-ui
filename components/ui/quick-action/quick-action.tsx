import { Pressable, View } from 'react-native';

import { buttonContentVariants, buttonVariants } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Orb } from '@/components/ui/orb';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import {
  QUICK_ACTION_ICON_SIZE,
  QUICK_ACTION_LABEL_VARIANT,
  QUICK_ACTION_ORB_DIAMETER,
} from './quick-action.constants';
import type { QuickActionProps } from './quick-action.types';

export function QuickAction(props: QuickActionProps) {
  const { label, onPress, disabled = false, className } = props;

  return (
    <Pressable
      role="button"
      aria-label={label}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={onPress}
      className={cn(
        'w-20 items-center gap-2 web:outline-none',
        disabled && 'opacity-50',
        className
      )}>
      {({ pressed }) => (
        <>
          <View
            className={cn(
              buttonVariants({ variant: 'secondary', size: 'icon-lg' }),
              pressed && 'opacity-90'
            )}>
            {props.type === 'orb' ? (
              <Orb size={QUICK_ACTION_ORB_DIAMETER} glow={false} />
            ) : (
              <Icon
                as={props.icon}
                size={QUICK_ACTION_ICON_SIZE}
                className={buttonContentVariants({ variant: 'secondary' })}
              />
            )}
          </View>
          <Text variant={QUICK_ACTION_LABEL_VARIANT} className="text-center" numberOfLines={1}>
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
}
