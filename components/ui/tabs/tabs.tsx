import { Pressable, ScrollView, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import { useThemeColors } from '@/hooks/use-theme-colors';
import { cn } from '@/lib/utils';

import { TABS_LABEL_VARIANT } from './tabs.constants';
import type { TabsProps } from './tabs.types';
import {
  tabsListClassName,
  tabsScrollableListClassName,
  tabsTriggerVariants,
} from './tabs.variants';

export function Tabs({
  options,
  value,
  defaultValue,
  onValueChange,
  accessibilityLabel,
  scrollable = false,
  className,
}: TabsProps) {
  const colors = useThemeColors();
  const [selected, setSelected] = useControllableState({
    value,
    defaultValue: defaultValue ?? options[0]?.value,
    onChange: (next) => next !== undefined && onValueChange?.(next),
  });

  const list = (
    <View
      role="tablist"
      aria-label={accessibilityLabel}
      className={cn(tabsListClassName, scrollable && tabsScrollableListClassName, className)}>
      {options.map((option) => {
        const isSelected = option.value === selected;
        return (
          <Pressable
            key={option.value}
            role="tab"
            aria-selected={isSelected}
            onPress={() => setSelected(option.value)}
            className={tabsTriggerVariants({ selected: isSelected, scrollable })}
            style={isSelected ? { boxShadow: `0px 1px 2px ${colors.shadow}` } : undefined}>
            <Text variant={TABS_LABEL_VARIANT} tone={isSelected ? 'default' : 'muted'}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );

  if (!scrollable) {
    return list;
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="min-w-full">
      {list}
    </ScrollView>
  );
}
