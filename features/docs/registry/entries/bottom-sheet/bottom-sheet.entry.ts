import type { DocEntry } from '../../../types/docs.types';
import { BottomSheetExample } from './bottom-sheet.examples';

export const BOTTOM_SHEET_ENTRY: DocEntry = {
  slug: 'bottom-sheet',
  title: 'Bottom sheet',
  description:
    'Sheet that rises from the bottom edge over the overlay, for a choice that keeps the screen behind it. It uses the same parts as Dialog.',
  layer: 'organism',
  examples: [{ title: 'Default', previewClassName: 'min-h-[30rem]', Preview: BottomSheetExample }],
};
