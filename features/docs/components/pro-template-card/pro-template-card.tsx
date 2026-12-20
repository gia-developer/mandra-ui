import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { SITE_PRO_URL } from '@/features/site';

import { DOCS_LABELS } from '../../constants/docs-content';
import type { ProTemplateCardProps } from './pro-template-card.types';

export function ProTemplateCard({ title }: ProTemplateCardProps) {
  return (
    <Link href={SITE_PRO_URL} asChild>
      <Pressable
        accessibilityRole="link"
        aria-label={`${title}, ${DOCS_LABELS.proFlow}`}
        className="w-full gap-1 rounded-3xl border border-border bg-card p-5 active:bg-pressed web:hover:border-input web:md:w-[calc(50%-8px)]">
        <Text variant="xs-medium" tone="primary">
          {DOCS_LABELS.pro}
        </Text>
        <Text variant="base-medium">{title}</Text>
        <View className="flex-row flex-wrap gap-1">
          <Text variant="sm-normal" tone="muted">
            {DOCS_LABELS.proFlow}
          </Text>
          <Text variant="sm-medium-underline" tone="primary">
            {DOCS_LABELS.getPro}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}
