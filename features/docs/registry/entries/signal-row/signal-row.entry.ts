import type { DocEntry } from '../../../types/docs.types';
import { SignalRowRiskExample } from './signal-row.examples';

export const SIGNAL_ROW_ENTRY: DocEntry = {
  slug: 'signal-row',
  title: 'Signal row',
  description: 'One reason behind a risk score, with an icon colored by its risk level.',
  layer: 'molecule',
  examples: [{ title: 'Risk', Preview: SignalRowRiskExample }],
};
