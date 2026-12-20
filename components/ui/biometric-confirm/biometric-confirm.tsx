import { View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import {
  BIOMETRIC_DESCRIPTION_VARIANT,
  BIOMETRIC_ICON,
  BIOMETRIC_ICON_SIZE,
  BIOMETRIC_TITLE_VARIANT,
} from './biometric-confirm.constants';
import type { BiometricConfirmProps } from './biometric-confirm.types';
import { biometricIndicatorVariants } from './biometric-confirm.variants';

export function BiometricConfirm({ state, title, description, className }: BiometricConfirmProps) {
  const { icon, tone } = BIOMETRIC_ICON[state];

  return (
    <View
      role="status"
      aria-live="polite"
      className={cn('w-full items-center gap-5 px-4 py-6', className)}>
      <View className={biometricIndicatorVariants({ state })}>
        <Icon as={icon} size={BIOMETRIC_ICON_SIZE} tone={tone} />
      </View>
      <View className="w-full items-center gap-1.5">
        <Text variant={BIOMETRIC_TITLE_VARIANT} className="text-center">
          {title}
        </Text>
        {description ? (
          <Text variant={BIOMETRIC_DESCRIPTION_VARIANT} tone="muted" className="text-center">
            {description}
          </Text>
        ) : null}
      </View>
    </View>
  );
}
