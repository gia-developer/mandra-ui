import { View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Orb } from '@/components/ui/orb';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { BADGE_ICON_SIZE, BADGE_ORB_DIAMETER, BADGE_TEXT_VARIANT } from './badge.constants';
import type { BadgeProps } from './badge.types';
import { badgeTextVariants, badgeVariants } from './badge.variants';

export function Badge({ children, variant = 'default', icon, className, ...props }: BadgeProps) {
  const textClassName = badgeTextVariants({ variant });

  return (
    <View className={cn(badgeVariants({ variant }), className)} {...props}>
      {variant === 'agent' ? <Orb size={BADGE_ORB_DIAMETER} glow={false} /> : null}
      {icon && variant !== 'agent' ? (
        <Icon as={icon} size={BADGE_ICON_SIZE} className={textClassName} />
      ) : null}
      <Text variant={BADGE_TEXT_VARIANT} className={textClassName}>
        {children}
      </Text>
    </View>
  );
}
