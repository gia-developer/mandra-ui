import type { DocEntry } from '../../../types/docs.types';
import { AlertVariantsExample, AlertRiskExample, AlertAgentExample } from './alert.examples';

export const ALERT_ENTRY: DocEntry = {
  slug: 'alert',
  title: 'Alert',
  description:
    'Inline message about the current screen. Risk variants back the scam prevention flows.',
  layer: 'molecule',
  examples: [
    { title: 'Variants', Preview: AlertVariantsExample },
    { title: 'Risk', Preview: AlertRiskExample },
    { title: 'Agent with action', Preview: AlertAgentExample },
  ],
};
