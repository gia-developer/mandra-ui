import type { Href } from 'expo-router';

import type { TemplateFlowDef } from '@/features/templates';

export type TemplateCardProps = {
  flow: TemplateFlowDef;
  href: Href;
};
