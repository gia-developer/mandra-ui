import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { SITE_PRO_URL } from '@/features/site';

import { DOCS_LABELS } from '../../constants/docs-content';
import type { DocsNavItemProps } from './docs-nav.types';
import { navItemVariants } from './docs-nav.variants';

export function DocsNavItem({ item, active }: DocsNavItemProps) {
  if (item.locked) {
    return (
      <Link href={SITE_PRO_URL} asChild>
        <Pressable
          accessibilityRole="link"
          aria-label={`${item.title}, ${DOCS_LABELS.proFlow}`}
          className={navItemVariants({ active: false })}>
          <Text variant="sm-normal" tone="muted">
            {item.title}
          </Text>
          <Text variant="xs-medium" tone="primary">
            {DOCS_LABELS.pro}
          </Text>
        </Pressable>
      </Link>
    );
  }

  if (!item.available) {
    return (
      <View className={navItemVariants({ active: false, available: false })}>
        <Text variant="sm-normal" tone="muted">
          {item.title}
        </Text>
        <Text variant="xs-medium" tone="muted">
          {DOCS_LABELS.soon}
        </Text>
      </View>
    );
  }

  return (
    <Link href={item.href} asChild>
      <Pressable
        accessibilityRole="link"
        aria-current={active ? 'page' : undefined}
        className={navItemVariants({ active })}>
        <Text variant={active ? 'sm-medium' : 'sm-normal'} tone={active ? 'default' : 'muted'}>
          {item.title}
        </Text>
      </Pressable>
    </Link>
  );
}
