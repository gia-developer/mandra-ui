import type { DocEntry } from '../../../types/docs.types';
import { DialogExample } from './dialog.examples';

export const DIALOG_ENTRY: DocEntry = {
  slug: 'dialog',
  title: 'Dialog',
  description:
    'Modal window for short tasks such as editing a field. It closes with the close button, Cancel or the overlay.',
  layer: 'organism',
  examples: [{ title: 'Default', previewClassName: 'min-h-[26rem]', Preview: DialogExample }],
};
