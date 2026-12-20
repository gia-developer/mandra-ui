import type { DocEntry } from '../../../types/docs.types';
import { CheckboxDefaultExample, CheckboxStatesExample } from './checkbox.examples';

export const CHECKBOX_ENTRY: DocEntry = {
  slug: 'checkbox',
  title: 'Checkbox',
  description: 'Toggles one option on or off. It keeps a 44 px touch area around the 24 px box.',
  layer: 'atom',
  examples: [
    { title: 'Default', Preview: CheckboxDefaultExample },
    { title: 'States', Preview: CheckboxStatesExample },
  ],
};
