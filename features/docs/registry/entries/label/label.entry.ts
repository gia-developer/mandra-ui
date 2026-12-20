import type { DocEntry } from '../../../types/docs.types';
import { LabelDefaultExample, LabelDisabledExample, LabelRequiredExample } from './label.examples';

export const LABEL_ENTRY: DocEntry = {
  slug: 'label',
  title: 'Label',
  description:
    'Names a form control. It can mark the field as required and follows its disabled state.',
  layer: 'atom',
  examples: [
    { title: 'Default', Preview: LabelDefaultExample },
    { title: 'Required', Preview: LabelRequiredExample },
    { title: 'Disabled', Preview: LabelDisabledExample },
  ],
};
