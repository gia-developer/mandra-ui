import type { DocEntry } from '../../../types/docs.types';
import {
  ButtonVariantsExample,
  ButtonSizesExample,
  ButtonIconSizesExample,
  ButtonWithIconsExample,
  ButtonStatesExample,
} from './button.examples';

export const BUTTON_ENTRY: DocEntry = {
  slug: 'button',
  title: 'Button',
  description:
    'Triggers an action. Includes the icon-only sizes, a loading state with a spinner and a focus ring on web.',
  layer: 'atom',
  examples: [
    { title: 'Variants', Preview: ButtonVariantsExample },
    { title: 'Sizes', Preview: ButtonSizesExample },
    { title: 'Icon sizes', Preview: ButtonIconSizesExample },
    { title: 'With icons', Preview: ButtonWithIconsExample },
    { title: 'Loading and disabled', Preview: ButtonStatesExample },
  ],
};
