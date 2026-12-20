import type { DocEntry } from '../../../types/docs.types';
import { AgentIdentityRowExample, AgentIdentityStackedExample } from './agent-identity.examples';

export const AGENT_IDENTITY_ENTRY: DocEntry = {
  slug: 'agent-identity',
  title: 'Agent identity',
  description: 'Who the AI agent is and its status. Paused and revoked agents show a faded orb.',
  layer: 'molecule',
  examples: [
    { title: 'Row', Preview: AgentIdentityRowExample },
    { title: 'Stacked', Preview: AgentIdentityStackedExample },
  ],
};
