import type { DocEntry } from '../../../types/docs.types';
import { AgentPermissionsStatusesExample } from './agent-permissions.examples';

export const AGENT_PERMISSIONS_ENTRY: DocEntry = {
  slug: 'agent-permissions',
  title: 'Agent permissions',
  description:
    'What an agent is allowed to do, with its limits and the controls to pause or revoke it.',
  layer: 'organism',
  examples: [{ title: 'Statuses', Preview: AgentPermissionsStatusesExample }],
};
