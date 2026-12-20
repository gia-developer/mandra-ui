import type { DocEntry } from '../../../types/docs.types';
import { BadgeVariantsExample, BadgeRiskExample, BadgeWithIconExample } from './badge.examples';

export const BADGE_ENTRY: DocEntry = {
  slug: 'badge',
  title: 'Badge',
  description:
    'Short status label. Status and risk variants use the muted surface with an AAA text token.',
  layer: 'atom',
  examples: [
    { title: 'Variants', Preview: BadgeVariantsExample },
    { title: 'Risk', Preview: BadgeRiskExample },
    { title: 'With icon or orb', Preview: BadgeWithIconExample },
  ],
};
