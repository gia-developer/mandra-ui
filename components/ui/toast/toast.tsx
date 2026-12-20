import { View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Orb } from '@/components/ui/orb';
import { Text } from '@/components/ui/text';
import { useThemeColors } from '@/hooks/use-theme-colors';
import { cn } from '@/lib/utils';

import {
  TOAST_DESCRIPTION_VARIANT,
  TOAST_ICON,
  TOAST_ICON_SIZE,
  TOAST_ORB_DIAMETER,
  TOAST_TITLE_VARIANT,
} from './toast.constants';
import type { ToastProps } from './toast.types';
import { toastClassName } from './toast.variants';

export function Toast({ variant = 'default', title, description, action, className }: ToastProps) {
  const colors = useThemeColors();

  return (
    <View
      role="status"
      aria-live="polite"
      className={cn(toastClassName, className)}
      style={{ boxShadow: `inset 0px 1px 0px 0px ${colors.glassHighlight}` }}>
      {variant === 'agent' ? (
        <Orb size={TOAST_ORB_DIAMETER} />
      ) : (
        <Icon
          as={TOAST_ICON[variant].icon}
          size={TOAST_ICON_SIZE}
          tone={TOAST_ICON[variant].tone}
        />
      )}
      <View className="flex-1 items-start gap-3">
        <View className="w-full gap-1">
          <Text variant={TOAST_TITLE_VARIANT}>{title}</Text>
          {description ? <Text variant={TOAST_DESCRIPTION_VARIANT}>{description}</Text> : null}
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
