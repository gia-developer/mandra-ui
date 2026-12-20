import { ScrollView, View } from 'react-native';

import { Text } from '@/components/ui/text';

import { DOCS_SECTION_DESCRIPTION } from '../../constants/docs-content';
import { useNavSections } from '../../hooks/use-nav-sections';
import { DocsNav } from '../docs-nav';

export function DocsSidebar() {
  const { activeSection, activeHref } = useNavSections();

  return (
    <View className="hidden w-60 border-r border-border md:flex lg:w-64">
      <ScrollView className="flex-1" contentContainerClassName="gap-4 px-3 py-6">
        <View className="gap-1 px-3">
          <Text variant="sm-medium">{activeSection.title}</Text>
          <Text variant="xs-normal" tone="muted">
            {DOCS_SECTION_DESCRIPTION[activeSection.id]}
          </Text>
        </View>
        <DocsNav key={activeSection.id} section={activeSection} activeHref={activeHref} />
      </ScrollView>
    </View>
  );
}
