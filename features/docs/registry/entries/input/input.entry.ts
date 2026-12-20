import type { DocEntry } from '../../../types/docs.types';
import { InputDefaultExample, InputWithIconsExample, InputStatesExample } from './input.examples';

export const INPUT_ENTRY: DocEntry = {
  slug: 'input',
  title: 'Input',
  description:
    'Single line text field. Focus shows the neutral ring on every platform; errors use a 2 px destructive border.',
  layer: 'atom',
  examples: [
    { title: 'Sizes', Preview: InputDefaultExample },
    { title: 'With icons', Preview: InputWithIconsExample },
    { title: 'Error and disabled', Preview: InputStatesExample },
  ],
};
