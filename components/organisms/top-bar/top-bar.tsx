import { ChevronLeft, X } from 'lucide-react-native';
import { View } from 'react-native';

import { Avatar } from '@/components/ui/avatar';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { TopBarSlot } from './top-bar-slot';
import {
  TOP_BAR_GREETING_VARIANT,
  TOP_BAR_LABELS,
  TOP_BAR_NAME_VARIANT,
  TOP_BAR_TITLE_VARIANT,
} from './top-bar.constants';
import type { TopBarProps } from './top-bar.types';

export function TopBar(props: TopBarProps) {
  if (props.variant === 'home') {
    return (
      <View
        role="banner"
        className={cn('h-14 w-full flex-row items-center gap-3 px-4', props.className)}>
        <Avatar type="initials" initials={props.initials} />
        <View className="flex-1">
          <Text variant={TOP_BAR_GREETING_VARIANT} tone="muted">
            {props.greeting}
          </Text>
          <Text variant={TOP_BAR_NAME_VARIANT}>{props.name}</Text>
        </View>
        {props.action ? <TopBarSlot action={props.action} /> : null}
      </View>
    );
  }

  const leading =
    props.variant === 'page' && props.onBack
      ? {
          icon: ChevronLeft,
          accessibilityLabel: props.backLabel ?? TOP_BAR_LABELS.back,
          onPress: props.onBack,
        }
      : undefined;
  const trailing =
    props.variant === 'modal'
      ? {
          icon: X,
          accessibilityLabel: props.closeLabel ?? TOP_BAR_LABELS.close,
          onPress: props.onClose,
        }
      : props.action;

  return (
    <View
      role="banner"
      className={cn('h-14 w-full flex-row items-center gap-2 px-2', props.className)}>
      <TopBarSlot action={leading} />
      <Text
        variant={TOP_BAR_TITLE_VARIANT}
        role="heading"
        numberOfLines={1}
        className="flex-1 text-center">
        {props.title}
      </Text>
      <TopBarSlot action={trailing} />
    </View>
  );
}
