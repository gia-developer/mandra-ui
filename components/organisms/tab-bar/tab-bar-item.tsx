import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Orb } from '@/components/ui/orb';
import { Text } from '@/components/ui/text';

import { TAB_BAR_ICON_SIZE, TAB_BAR_ORB_DIAMETER } from './tab-bar.constants';
import type { TabBarItemProps } from './tab-bar.types';
import { tabBarItemVariants } from './tab-bar.variants';

export function TabBarItem({ item, active, onPress }: TabBarItemProps) {
  return (
    <Pressable
      role="tab"
      aria-selected={active}
      aria-label={item.label}
      onPress={onPress}
      className={tabBarItemVariants({ active })}>
      {item.type === 'orb' ? (
        <View className={active ? undefined : 'opacity-60'}>
          <Orb size={TAB_BAR_ORB_DIAMETER} glow={false} />
        </View>
      ) : (
        <Icon as={item.icon} size={TAB_BAR_ICON_SIZE} tone={active ? 'primary' : 'muted'} />
      )}
      <Text variant={active ? 'xs-semibold' : 'xs-medium'} tone={active ? 'default' : 'muted'}>
        {item.label}
      </Text>
    </Pressable>
  );
}
