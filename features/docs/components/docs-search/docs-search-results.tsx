import { Pressable, ScrollView, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { DOCS_LABELS } from '../../constants/docs-content';
import type { DocsSearchResultsProps } from './docs-search.types';

export function DocsSearchResults({ results, activeIndex, onSelect }: DocsSearchResultsProps) {
  if (results.length === 0) {
    return (
      <View className="items-center py-8">
        <Text variant="sm-normal" tone="muted">
          {DOCS_LABELS.searchEmpty}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView className="max-h-80" keyboardShouldPersistTaps="handled">
      <View role="list" aria-label={DOCS_LABELS.search} className="gap-0.5">
        {results.map((result, index) => (
          <Pressable
            key={result.item.path}
            role="button"
            aria-selected={index === activeIndex}
            onPress={() => onSelect(result)}
            className={cn(
              'min-h-11 flex-row items-center justify-between gap-3 rounded-lg px-3 active:bg-pressed web:hover:bg-accent',
              index === activeIndex && 'bg-accent'
            )}>
            <Text variant="sm-medium" numberOfLines={1} className="flex-1">
              {result.item.title}
            </Text>
            <Text variant="xs-normal" tone="muted" numberOfLines={1}>
              {`${result.section}, ${result.group}`}
            </Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
