import type { DocEntry } from '../../../types/docs.types';
import { RadioDefaultExample, RadioDisabledExample } from './radio.examples';

export const RADIO_ENTRY: DocEntry = {
  slug: 'radio',
  title: 'Radio',
  description: 'Selects one option from a set. Radio group, the molecule, will handle the set.',
  layer: 'atom',
  examples: [
    { title: 'Default', Preview: RadioDefaultExample },
    { title: 'States', Preview: RadioDisabledExample },
  ],
};
