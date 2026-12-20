import { ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { DocsNavItem } from './docs-nav-item';
import type { DocsNavGroupProps } from './docs-nav.types';

export function DocsNavGroup({ group, activeHref, open, onToggle }: DocsNavGroupProps) {
  const ready = group.items.filter((item) => item.available).length;

  return (
    <View className="gap-1">
      <Pressable
        role="button"
        aria-expanded={open}
        onPress={onToggle}
        className="min-h-11 flex-row items-center gap-2 rounded-lg px-3 active:bg-pressed web:hover:bg-accent md:min-h-9">
        <Icon
          as={ChevronRight}
          size="xs"
          tone="muted"
          className={cn('web:transition-transform', open && 'rotate-90')}
        />
        <Text variant="xs-semibold" className="flex-1">
          {group.title}
        </Text>
        <Text variant="xs-medium" tone="muted">
          {ready > 0 ? String(ready) : ''}
        </Text>
      </Pressable>
      {open ? (
        <View className="gap-0.5 pl-3">
          {group.items.map((item) => (
            <DocsNavItem key={item.path} item={item} active={item.path === activeHref} />
          ))}
        </View>
      ) : null}
    </View>
  );
}
