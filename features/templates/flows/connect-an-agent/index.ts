import { defineFlow, defineScreen } from '../../utils/screens';
import {
  AuthorizeAgentScreen,
  ConnectAgentScreen,
  SpendingLimitsScreen,
} from './connect-an-agent.screens';

export const CONNECT_AN_AGENT_FLOW = defineFlow(
  2,
  'Connect an agent',
  'The user lets an AI agent pay on their behalf and decides what it can buy, how much and until when.',
  [
    defineScreen('04', 'Connect an agent', ConnectAgentScreen),
    defineScreen('05', 'Authorize agent', AuthorizeAgentScreen),
    defineScreen('06', 'Spending limits', SpendingLimitsScreen),
  ]
);
