import { CalendarClock, ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import {
  PERMISSION_EXPIRY_DESCRIPTION_VARIANT,
  PERMISSION_EXPIRY_ICON_SIZE,
  PERMISSION_EXPIRY_TITLE_VARIANT,
} from './permission-expiry.constants';
import type { PermissionExpiryProps } from './permission-expiry.types';
import {
  permissionExpiryAccentVariants,
  permissionExpiryVariants,
} from './permission-expiry.variants';

export function PermissionExpiry({
  state,
  title,
  description,
  onPress,
  className,
}: PermissionExpiryProps) {
  const accent = permissionExpiryAccentVariants({ state });

  return (
    <Pressable
      role={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={onPress}
      className={cn(permissionExpiryVariants({ state }), className)}>
      <Icon as={CalendarClock} size={PERMISSION_EXPIRY_ICON_SIZE} className={accent} />
      <View className="flex-1 gap-1">
        <Text variant={PERMISSION_EXPIRY_TITLE_VARIANT} className={accent}>
          {title}
        </Text>
        {description ? (
          <Text variant={PERMISSION_EXPIRY_DESCRIPTION_VARIANT}>{description}</Text>
        ) : null}
      </View>
      {onPress ? (
        <Icon as={ChevronRight} size={PERMISSION_EXPIRY_ICON_SIZE} className={accent} />
      ) : null}
    </Pressable>
  );
}
