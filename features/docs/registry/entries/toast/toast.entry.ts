import type { DocEntry } from '../../../types/docs.types';
import { ToastVariantsExample } from './toast.examples';

export const TOAST_ENTRY: DocEntry = {
  slug: 'toast',
  title: 'Toast',
  description:
    'Short confirmation shown over the screen. It uses the glass surface, so it is shown here over a backdrop.',
  layer: 'molecule',
  examples: [{ title: 'Variants', Preview: ToastVariantsExample }],
};
