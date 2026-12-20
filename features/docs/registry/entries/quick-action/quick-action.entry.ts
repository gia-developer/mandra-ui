import type { DocEntry } from '../../../types/docs.types';
import { QuickActionDefaultExample, QuickActionDisabledExample } from './quick-action.examples';

export const QUICK_ACTION_ENTRY: DocEntry = {
  slug: 'quick-action',
  title: 'Quick action',
  description:
    'Shortcut on the home screen. It uses the secondary icon button and can show the agent orb.',
  layer: 'molecule',
  examples: [
    { title: 'Default', Preview: QuickActionDefaultExample },
    { title: 'States', Preview: QuickActionDisabledExample },
  ],
};
