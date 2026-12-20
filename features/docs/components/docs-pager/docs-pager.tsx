import { Link } from 'expo-router';
import { ArrowLeft, ArrowRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { DOCS_LABELS } from '../../constants/docs-content';
import type { DocsPagerLinkProps, DocsPagerProps } from './docs-pager.types';

function DocsPagerLink({ item, label, align }: DocsPagerLinkProps) {
  const end = align === 'end';

  return (
    <Link href={item.href} asChild>
      <Pressable
        accessibilityRole="link"
        aria-label={`${label}: ${item.title}`}
        className={cn(
          'flex-1 gap-1 rounded-2xl border border-border p-4 active:bg-pressed web:hover:bg-accent',
          end && 'items-end'
        )}>
        <View className={cn('flex-row items-center gap-1', end && 'flex-row-reverse')}>
          <Icon as={end ? ArrowRight : ArrowLeft} size="xs" tone="muted" />
          <Text variant="xs-medium" tone="muted">
            {label}
          </Text>
        </View>
        <Text variant="base-medium">{item.title}</Text>
      </Pressable>
    </Link>
  );
}

export function DocsPager({ previous, next }: DocsPagerProps) {
  if (!previous && !next) return null;

  return (
    <View role="navigation" className="flex-row gap-3 border-t border-border pt-8">
      {previous ? (
        <DocsPagerLink item={previous} label={DOCS_LABELS.previous} align="start" />
      ) : (
        <View className="flex-1" />
      )}
      {next ? (
        <DocsPagerLink item={next} label={DOCS_LABELS.next} align="end" />
      ) : (
        <View className="flex-1" />
      )}
    </View>
  );
}
