import type { DocEntry } from '../../../types/docs.types';
import { RadioGroupDefaultExample } from './radio-group.examples';

export const RADIO_GROUP_ENTRY: DocEntry = {
  slug: 'radio-group',
  title: 'Radio group',
  description: 'A set of options where only one can be selected. Each row can be tapped anywhere.',
  layer: 'molecule',
  examples: [{ title: 'Default', Preview: RadioGroupDefaultExample }],
};
