import { View } from 'react-native';

import { useThemeColors } from '@/hooks/use-theme-colors';
import { cn } from '@/lib/utils';

import { TabBarItem } from './tab-bar-item';
import type { TabBarProps } from './tab-bar.types';
import { tabBarClassName } from './tab-bar.variants';

export function TabBar({
  items,
  value,
  onValueChange,
  accessibilityLabel,
  className,
}: TabBarProps) {
  const colors = useThemeColors();

  return (
    <View
      role="tablist"
      aria-label={accessibilityLabel}
      className={cn(tabBarClassName, className)}
      style={{ boxShadow: `inset 0px 1px 0px 0px ${colors.glassHighlight}` }}>
      {items.map((item) => (
        <TabBarItem
          key={item.value}
          item={item}
          active={item.value === value}
          onPress={() => onValueChange(item.value)}
        />
      ))}
    </View>
  );
}
