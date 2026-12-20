import { Redirect, useLocalSearchParams } from 'expo-router';

import { getTemplateFlowSlugs, resolveScreen, templateScreenHref } from '@/features/templates';

export function generateStaticParams() {
  return getTemplateFlowSlugs().map((flow) => ({ flow }));
}

export default function TemplateFlowRoute() {
  const { flow } = useLocalSearchParams<{ flow: string }>();
  const first = resolveScreen(flow);
  return first ? (
    <Redirect href={templateScreenHref(flow, first.slug)} />
  ) : (
    <Redirect href="/docs/templates" />
  );
}
