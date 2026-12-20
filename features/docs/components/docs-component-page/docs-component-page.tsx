import { Link, usePathname } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { PageHead } from '@/features/site';

import { DOCS_LABELS, DOCS_LAYER_LABEL } from '../../constants/docs-content';
import { DOCS_HOME_ROUTE } from '../../constants/docs-routes';
import { useNavSections } from '../../hooks/use-nav-sections';
import { getDocEntry } from '../../registry/docs-registry';
import { findPager } from '../../utils/navigation';
import { componentPath } from '../../utils/routes';
import { exampleAnchorId } from '../../utils/scroll';
import { ComponentPreview } from '../component-preview';
import { DocsPageHeader } from '../docs-page-header';
import { DocsPager } from '../docs-pager';
import { useDocsToc } from '../docs-toc';
import type { DocsComponentPageProps } from './docs-component-page.types';

export function DocsComponentPage({ slug }: DocsComponentPageProps) {
  const entry = getDocEntry(slug);
  const pathname = usePathname();
  const { activeSection } = useNavSections();
  const { setItems } = useDocsToc();
  const pager = findPager(activeSection, pathname);

  useEffect(() => {
    setItems(
      entry?.examples.map((example) => ({
        id: exampleAnchorId(example.title),
        title: example.title,
      })) ?? []
    );
    return () => setItems([]);
  }, [entry, setItems]);

  if (!entry) {
    return (
      <View className="gap-6">
        <DocsPageHeader
          title={DOCS_LABELS.notFoundTitle}
          description={DOCS_LABELS.notFoundDescription}
        />
        <Link href={DOCS_HOME_ROUTE}>
          <Text variant="base-medium-underline" tone="primary">
            {DOCS_LABELS.backHome}
          </Text>
        </Link>
      </View>
    );
  }

  return (
    <View className="gap-12">
      <PageHead title={entry.title} description={entry.description} path={componentPath(slug)} />
      <DocsPageHeader
        eyebrow={DOCS_LAYER_LABEL[entry.layer]}
        title={entry.title}
        description={entry.description}
      />
      <View className="gap-10">
        {entry.examples.map((example) => (
          <ComponentPreview key={example.title} slug={entry.slug} example={example} />
        ))}
      </View>
      <DocsPager previous={pager.previous} next={pager.next} />
    </View>
  );
}
