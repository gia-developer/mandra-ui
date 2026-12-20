import { ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import {
  LIMIT_ROW_CHEVRON_SIZE,
  LIMIT_ROW_DESCRIPTION_VARIANT,
  LIMIT_ROW_TITLE_VARIANT,
  LIMIT_ROW_VALUE_VARIANT,
} from './limit-row.constants';
import type { LimitRowProps } from './limit-row.types';

export function LimitRow({
  title,
  description,
  control,
  separator = false,
  className,
}: LimitRowProps) {
  const text = (
    <View className="flex-1 gap-0.5">
      <Text variant={LIMIT_ROW_TITLE_VARIANT}>{title}</Text>
      {description ? (
        <Text variant={LIMIT_ROW_DESCRIPTION_VARIANT} tone="muted">
          {description}
        </Text>
      ) : null}
    </View>
  );

  return (
    <View className={cn('w-full', className)}>
      {control.type === 'progress' ? (
        <View className="w-full gap-3 px-4 py-3">
          {text}
          <Progress value={control.value} variant="agent" accessibilityLabel={title} />
        </View>
      ) : null}
      {control.type === 'switch' ? (
        <View className="w-full flex-row items-center gap-3 px-4 py-3">
          {text}
          <Switch
            checked={control.checked}
            onCheckedChange={control.onCheckedChange}
            accessibilityLabel={title}
          />
        </View>
      ) : null}
      {control.type === 'value' ? (
        <Pressable
          role={control.onPress ? 'button' : undefined}
          disabled={!control.onPress}
          onPress={control.onPress}
          className="w-full flex-row items-center gap-3 rounded-2xl px-4 py-3 active:bg-pressed">
          {text}
          <Text variant={LIMIT_ROW_VALUE_VARIANT}>{control.value}</Text>
          <Icon as={ChevronRight} size={LIMIT_ROW_CHEVRON_SIZE} tone="muted" />
        </Pressable>
      ) : null}
      {separator ? <Separator /> : null}
    </View>
  );
}
