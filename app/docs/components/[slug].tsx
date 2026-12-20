import { useLocalSearchParams } from 'expo-router';

import { DocsComponentPage, getDocSlugs } from '@/features/docs';

export function generateStaticParams() {
  return getDocSlugs().map((slug) => ({ slug }));
}

export default function DocsComponentScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();

  return <DocsComponentPage slug={slug} />;
}
