import type { DocEntry } from '../../../types/docs.types';
import { AgentApprovalCardStatesExample } from './agent-approval-card.examples';

export const AGENT_APPROVAL_CARD_ENTRY: DocEntry = {
  slug: 'agent-approval-card',
  title: 'Agent approval card',
  description: 'Payment an agent wants to make, waiting for the user to approve or decline it.',
  layer: 'organism',
  examples: [{ title: 'States', Preview: AgentApprovalCardStatesExample }],
};
