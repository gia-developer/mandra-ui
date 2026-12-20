import { defineFlow, defineScreen } from '../../utils/screens';
import {
  CoolingOffScreen,
  RecipientCloseMatchScreen,
  RecipientMatchScreen,
  RecipientNoMatchScreen,
  SecurityCheckScreen,
} from './scam-prevention.screens';

export const SCAM_PREVENTION_FLOW = defineFlow(
  5,
  'Scam prevention',
  'The app checks the recipient before a payment and slows the user down when it looks like a scam.',
  [
    defineScreen('12', 'Recipient check, match', RecipientMatchScreen),
    defineScreen('13', 'Recipient check, close match', RecipientCloseMatchScreen),
    defineScreen('14', 'Recipient check, no match', RecipientNoMatchScreen),
    defineScreen('15', 'Scam alert', SecurityCheckScreen),
    defineScreen('16', 'Cooling-off period', CoolingOffScreen),
  ]
);
