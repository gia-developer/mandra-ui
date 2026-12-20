import { Link } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';

import { DOCS_LABELS, DOCS_SECTION_DESCRIPTION } from '../../constants/docs-content';
import { sectionItems } from '../../utils/navigation';
import type { SectionCardProps } from './section-card.types';

export function SectionCard({ section }: SectionCardProps) {
  const items = sectionItems(section);
  const ready = items.filter((item) => item.available).length;
  const count =
    ready > 0 ? `${ready} ${DOCS_LABELS.ready}` : `${items.length} ${DOCS_LABELS.planned}`;

  return (
    <Link href={section.href} asChild>
      <Pressable
        accessibilityRole="link"
        className="flex-1 gap-3 rounded-2xl border border-border bg-card p-5 active:bg-pressed web:hover:bg-accent">
        <View className="flex-row items-center justify-between">
          <Text variant="lg-medium">{section.title}</Text>
          <Icon as={ArrowRight} size="sm" tone="muted" />
        </View>
        <Text variant="sm-normal" tone="muted">
          {DOCS_SECTION_DESCRIPTION[section.id]}
        </Text>
        <Text variant="xs-medium" tone="primary">
          {count}
        </Text>
        <Text variant="xs-normal" tone="muted">
          {section.groups.map((group) => group.title).join(', ')}
        </Text>
      </Pressable>
    </Link>
  );
}
