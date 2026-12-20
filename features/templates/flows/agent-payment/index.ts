import { defineFlow, defineScreen } from '../../utils/screens';
import {
  ApproveOrDeclineScreen,
  ConfirmFaceIdScreen,
  LockScreenRequestScreen,
  PaidByAgentScreen,
} from './agent-payment.screens';

export const AGENT_PAYMENT_FLOW = defineFlow(
  3,
  'Agent payment',
  'The agent asks to pay, the user approves with Face ID and the payment is labelled as paid by the agent.',
  [
    defineScreen('07', 'Payment request (lock screen)', LockScreenRequestScreen),
    defineScreen('08', 'Approve or decline', ApproveOrDeclineScreen),
    defineScreen('09', 'Confirm with Face ID', ConfirmFaceIdScreen),
    defineScreen('10', 'Paid by agent', PaidByAgentScreen),
  ]
);
