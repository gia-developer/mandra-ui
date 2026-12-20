import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { PageHead } from '@/features/site';

import { DOCS_HOME } from '../../constants/docs-content';
import { DOCS_HOME_ROUTE } from '../../constants/docs-routes';
import { useNavSections } from '../../hooks/use-nav-sections';
import { DocsPageHeader } from '../docs-page-header';
import { SectionCard } from '../section-card';

export function DocsHome() {
  const { sections } = useNavSections();

  return (
    <View className="gap-12">
      <PageHead description={DOCS_HOME.description} path={DOCS_HOME_ROUTE} />
      <DocsPageHeader title={DOCS_HOME.title} description={DOCS_HOME.description} />
      <View className="gap-4">
        <View className="gap-1">
          <Text variant="xl-semibold" role="heading">
            {DOCS_HOME.sectionsTitle}
          </Text>
          <Text variant="sm-normal" tone="muted">
            {DOCS_HOME.sectionsDescription}
          </Text>
        </View>
        <View className="-m-2 flex-row flex-wrap">
          {sections
            .filter((section) => section.id !== 'get-started')
            .map((section) => (
              <View key={section.id} className="w-full p-2 md:w-1/2 xl:w-1/3">
                <SectionCard section={section} />
              </View>
            ))}
        </View>
      </View>
    </View>
  );
}
