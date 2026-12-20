import { useLocalSearchParams } from 'expo-router';

import { getTemplateScreenParams, TemplateRoute } from '@/features/templates';

export function generateStaticParams() {
  return getTemplateScreenParams();
}

export default function TemplateScreenRoute() {
  const { flow, step } = useLocalSearchParams<{ flow: string; step: string }>();
  return <TemplateRoute flow={flow} screen={step} />;
}
