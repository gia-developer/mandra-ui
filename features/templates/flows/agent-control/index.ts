import { defineFlow, defineScreen } from '../../utils/screens';
import { AgentControlScreen, RevokeAccessScreen } from './agent-control.screens';

export const AGENT_CONTROL_FLOW = defineFlow(
  4,
  'Agent control',
  'The user reviews an agent and revokes its access. The safe action is the primary button.',
  [
    defineScreen('11', 'Pause or revoke agent', AgentControlScreen),
    defineScreen('11', 'Revoke access', RevokeAccessScreen),
  ]
);
