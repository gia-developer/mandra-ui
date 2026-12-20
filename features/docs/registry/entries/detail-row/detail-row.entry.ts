import type { DocEntry } from '../../../types/docs.types';
import { DetailRowDefaultExample } from './detail-row.examples';

export const DETAIL_ROW_ENTRY: DocEntry = {
  slug: 'detail-row',
  title: 'Detail row',
  description: 'Label and value pair for receipts and summaries. The value can be text or a badge.',
  layer: 'molecule',
  examples: [{ title: 'Text and badge', Preview: DetailRowDefaultExample }],
};
