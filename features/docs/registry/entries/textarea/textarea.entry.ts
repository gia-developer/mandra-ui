import type { DocEntry } from '../../../types/docs.types';
import { TextareaDefaultExample, TextareaStatesExample } from './textarea.examples';

export const TEXTAREA_ENTRY: DocEntry = {
  slug: 'textarea',
  title: 'Textarea',
  description: 'Multi line text field with the same states as Input.',
  layer: 'atom',
  examples: [
    { title: 'Default', Preview: TextareaDefaultExample },
    { title: 'Error and disabled', Preview: TextareaStatesExample },
  ],
};
