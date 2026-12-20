import type { DocEntry } from '../../../types/docs.types';
import { LiftToPayInteractiveExample, LiftToPaySendingExample } from './lift-to-pay.examples';

export const LIFT_TO_PAY_ENTRY: DocEntry = {
  slug: 'lift-to-pay',
  title: 'Lift to pay',
  description:
    'Drag the button up and release to send. Screen readers can confirm it with a single action.',
  layer: 'molecule',
  examples: [
    { title: 'Idle and lifting', Preview: LiftToPayInteractiveExample },
    { title: 'Sending', Preview: LiftToPaySendingExample },
  ],
};
