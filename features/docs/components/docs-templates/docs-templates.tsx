import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { PageHead } from '@/features/site';
import { findFlow } from '@/features/templates';
import { toSlug } from '@/lib/string';

import { DOCS_TEMPLATES } from '../../constants/docs-content';
import { DOCS_TEMPLATES_ROUTE } from '../../constants/docs-routes';
import { useNavSections } from '../../hooks/use-nav-sections';
import { DocsPageHeader } from '../docs-page-header';
import { ProTemplateCard } from '../pro-template-card';
import { TemplateCard } from '../template-card';

export function DocsTemplates() {
  const { sections } = useNavSections();
  const templates = sections.find((section) => section.id === 'templates');

  return (
    <View className="gap-12">
      <PageHead
        title={DOCS_TEMPLATES.title}
        description={DOCS_TEMPLATES.description}
        path={DOCS_TEMPLATES_ROUTE}
      />
      <DocsPageHeader title={DOCS_TEMPLATES.title} description={DOCS_TEMPLATES.description} />
      {templates?.groups.map((group) => (
        <View key={group.title} className="gap-4">
          <Text variant="lg-medium" role="heading">
            {group.title}
          </Text>
          <View className="w-full gap-4 md:flex-row md:flex-wrap">
            {group.items.map((item) => {
              const flow = findFlow(toSlug(item.title));
              if (flow) return <TemplateCard key={flow.slug} flow={flow} href={item.href} />;
              return item.locked ? <ProTemplateCard key={item.title} title={item.title} /> : null;
            })}
          </View>
        </View>
      ))}
    </View>
  );
}
