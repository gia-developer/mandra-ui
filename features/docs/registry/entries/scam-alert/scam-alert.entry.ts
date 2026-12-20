import type { DocEntry } from '../../../types/docs.types';
import { ScamAlertRiskExample } from './scam-alert.examples';

export const SCAM_ALERT_ENTRY: DocEntry = {
  slug: 'scam-alert',
  title: 'Scam alert',
  description: 'Warning shown before a risky payment, with what we noticed and a safe way out.',
  layer: 'organism',
  examples: [{ title: 'Risk', Preview: ScamAlertRiskExample }],
};
