import type { DocEntry } from '../../../types/docs.types';
import { FieldDefaultExample, FieldStatesExample } from './field.examples';

export const FIELD_ENTRY: DocEntry = {
  slug: 'field',
  title: 'Field',
  description:
    'Label, input and a helper or error message together. Error messages carry the alert icon.',
  layer: 'molecule',
  examples: [
    { title: 'Default', Preview: FieldDefaultExample },
    { title: 'Error and disabled', Preview: FieldStatesExample },
  ],
};
