import type { DocEntry } from '../../../types/docs.types';
import { AlertDialogVariantsExample } from './alert-dialog.examples';

export const ALERT_DIALOG_ENTRY: DocEntry = {
  slug: 'alert-dialog',
  title: 'Alert dialog',
  description: 'Modal that asks the user to confirm an action. It only closes through its buttons.',
  layer: 'organism',
  examples: [
    { title: 'Variants', previewClassName: 'min-h-[26rem]', Preview: AlertDialogVariantsExample },
  ],
};
