import { useLocalSearchParams } from 'expo-router';

import { DocsTemplateFlow } from '@/features/docs';
import { getTemplateFlowSlugs } from '@/features/templates';

export function generateStaticParams() {
  return getTemplateFlowSlugs().map((flow) => ({ flow }));
}

export default function DocsTemplateFlowScreen() {
  const { flow } = useLocalSearchParams<{ flow: string }>();
  return <DocsTemplateFlow slug={flow} />;
}
