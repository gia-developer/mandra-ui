import { Link } from 'expo-router';
import { ExternalLink } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { PageHead } from '@/features/site';
import { findFlow, templateScreenHref } from '@/features/templates';

import { DOCS_LABELS } from '../../constants/docs-content';
import { TEMPLATE_FRAME_GAP, useDocsTemplateNav } from '../../hooks/use-docs-template-nav';
import { useNavSections } from '../../hooks/use-nav-sections';
import { findPager } from '../../utils/navigation';
import { templatePath } from '../../utils/routes';
import { DocsPageHeader } from '../docs-page-header';
import { DocsPager } from '../docs-pager';
import { TemplateFrame } from '../template-frame';
import type { DocsTemplateFlowProps } from './docs-template-flow.types';

export function DocsTemplateFlow({ slug }: DocsTemplateFlowProps) {
  const flow = findFlow(slug);
  const { nav, scrollRef } = useDocsTemplateNav(flow);
  const { activeSection } = useNavSections();

  if (!flow) {
    return (
      <DocsPageHeader title={DOCS_LABELS.notFoundTitle} description={DOCS_LABELS.flowNotFound} />
    );
  }

  const first = flow.screens[0];
  const pager = findPager(activeSection, templatePath(flow.slug));

  return (
    <View className="gap-10">
      <PageHead
        title={`${flow.title}, ${DOCS_LABELS.templatesTitle}`}
        description={flow.description}
        path={templatePath(flow.slug)}
      />
      <View className="gap-6">
        <DocsPageHeader
          eyebrow={`${DOCS_LABELS.flow} ${flow.number}, ${flow.screens.length} ${DOCS_LABELS.screens}`}
          title={flow.title}
          description={flow.description}
        />
        <View className="flex-row">
          <Link href={templateScreenHref(flow.slug, first.slug)} asChild>
            <Button variant="outline" trailingIcon={ExternalLink}>
              {DOCS_LABELS.openInApp}
            </Button>
          </Link>
        </View>
      </View>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator
        contentContainerClassName="pb-4"
        contentContainerStyle={{ gap: TEMPLATE_FRAME_GAP }}>
        {flow.screens.map((screen) => (
          <TemplateFrame key={screen.slug} flow={flow.slug} screen={screen} nav={nav} />
        ))}
      </ScrollView>
      <DocsPager previous={pager.previous} next={pager.next} />
    </View>
  );
}
