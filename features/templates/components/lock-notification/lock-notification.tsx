import { Pressable, View } from 'react-native';

import { Orb } from '@/components/ui/orb';
import { Text } from '@/components/ui/text';

import type { LockNotificationProps } from './lock-notification.types';

const ORB_SIZE = 28;

export function LockNotification({ title, time, body, onPress }: LockNotificationProps) {
  return (
    <Pressable
      role="button"
      aria-label={`${title}, ${body}`}
      onPress={onPress}
      className="w-full flex-row gap-2.5 rounded-3xl border border-glass-border bg-glass p-3.5 web:backdrop-blur-2xl">
      <View className="size-10 items-center justify-center rounded-xl bg-background">
        <Orb size={ORB_SIZE} />
      </View>
      <View className="flex-1 gap-0.5">
        <View className="w-full flex-row items-center gap-2">
          <Text variant="base-medium" numberOfLines={1} className="flex-1">
            {title}
          </Text>
          <Text variant="sm-normal">{time}</Text>
        </View>
        <Text variant="sm-normal">{body}</Text>
      </View>
    </Pressable>
  );
}
