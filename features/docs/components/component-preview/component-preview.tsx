import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { toSlug } from '@/lib/string';

import { SPECIMENS } from '../../registry/generated/specimens';
import { exampleAnchorId } from '../../utils/scroll';
import { CodeBlock } from '../code-block';
import { SpecimenTabsContext } from '../docs-specimen';
import { PreviewPortalHost } from '../preview-portal-host';
import { SpecimenTabs } from '../specimen-tabs';
import type { ComponentPreviewProps } from './component-preview.types';

export function ComponentPreview({ slug, example }: ComponentPreviewProps) {
  const { Preview } = example;
  const specimens = useMemo(() => SPECIMENS[slug]?.[example.title] ?? [], [slug, example.title]);
  const [activeLabel, setActiveLabel] = useState(specimens[0]?.label ?? null);
  const active = specimens.find((specimen) => specimen.label === activeLabel);
  const hasTabs = specimens.length > 1;
  const context = useMemo(
    () => ({ activeLabel: hasTabs ? activeLabel : null, showLabel: !hasTabs }),
    [activeLabel, hasTabs]
  );

  return (
    <View nativeID={exampleAnchorId(example.title)} className="gap-3 web:scroll-mt-6">
      <View className="gap-1">
        <Text variant="lg-medium" role="heading">
          {example.title}
        </Text>
        {example.description ? (
          <Text variant="sm-normal" tone="muted">
            {example.description}
          </Text>
        ) : null}
      </View>
      {hasTabs && activeLabel ? (
        <SpecimenTabs specimens={specimens} value={activeLabel} onValueChange={setActiveLabel} />
      ) : null}
      <View
        className={cn(
          'min-h-48 items-center justify-center overflow-hidden rounded-2xl border border-border bg-background p-6 md:p-10',
          example.previewClassName
        )}>
        <PreviewPortalHost name={`docs-preview-${slug}-${toSlug(example.title)}`}>
          <SpecimenTabsContext.Provider value={context}>
            <Preview />
          </SpecimenTabsContext.Provider>
        </PreviewPortalHost>
      </View>
      {active ? <CodeBlock code={active.code} /> : null}
    </View>
  );
}
