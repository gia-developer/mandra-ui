import { Pressable, View } from 'react-native';

import { Avatar } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { ListItemTrailing } from './list-item-trailing';
import { LIST_ITEM_SUBTITLE_VARIANT, LIST_ITEM_TITLE_VARIANT } from './list-item.constants';
import type { ListItemProps } from './list-item.types';

export function ListItem({
  title,
  subtitle,
  avatar,
  trailing = { type: 'none' },
  agentLabel,
  separator = false,
  onPress,
  className,
}: ListItemProps) {
  return (
    <View className={cn('w-full', className)}>
      <Pressable
        role={onPress ? 'button' : undefined}
        disabled={!onPress}
        onPress={onPress}
        className="w-full flex-row items-center gap-3 rounded-2xl px-4 py-3 active:bg-pressed">
        <Avatar {...avatar} />
        <View className="flex-1 gap-0.5">
          <Text variant={LIST_ITEM_TITLE_VARIANT} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text variant={LIST_ITEM_SUBTITLE_VARIANT} tone="muted" numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        <ListItemTrailing trailing={trailing} agentLabel={agentLabel} />
      </Pressable>
      {separator ? <Separator /> : null}
    </View>
  );
}
