import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { DevicePreview } from '@/components/ui/device-preview';
import { Text } from '@/components/ui/text';
import { ScreenPreview } from '@/features/templates';

import { DOCS_LABELS } from '../../constants/docs-content';
import { TEMPLATE_CARD_PREVIEW_HEIGHT } from '../../constants/docs-templates';
import type { TemplateCardProps } from './template-card.types';

export function TemplateCard({ flow, href }: TemplateCardProps) {
  const first = flow.screens[0];
  const { Component } = first;

  return (
    <Link href={href} asChild>
      <Pressable
        accessibilityRole="link"
        aria-label={flow.title}
        className="w-full overflow-hidden rounded-3xl border border-border bg-card active:bg-pressed web:hover:border-input web:md:w-[calc(50%-8px)]">
        <View className="w-full bg-muted">
          <DevicePreview height={TEMPLATE_CARD_PREVIEW_HEIGHT}>
            <ScreenPreview name={`card-${flow.slug}`}>
              <Component />
            </ScreenPreview>
          </DevicePreview>
        </View>
        <View className="gap-1 border-t border-border p-5">
          <Text variant="xs-medium" tone="muted">
            {`${DOCS_LABELS.flow} ${flow.number}, ${flow.screens.length} ${DOCS_LABELS.screens}`}
          </Text>
          <Text variant="base-medium">{flow.title}</Text>
          <Text variant="sm-normal" tone="muted" numberOfLines={2}>
            {flow.description}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}
