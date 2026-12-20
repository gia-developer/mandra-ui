import { defineFlow, defineScreen } from '../../utils/screens';
import {
  BasicsConfirmPaymentScreen,
  BasicsHomeScreen,
  BasicsTransactionScreen,
} from './basics.screens';

export const BASICS_FLOW = defineFlow(
  1,
  'Basics',
  'See the balance, confirm a payment and review a transaction.',
  [
    defineScreen('01', 'Home', BasicsHomeScreen),
    defineScreen('02', 'Confirm payment', BasicsConfirmPaymentScreen),
    defineScreen('03', 'Transaction detail', BasicsTransactionScreen),
  ]
);
