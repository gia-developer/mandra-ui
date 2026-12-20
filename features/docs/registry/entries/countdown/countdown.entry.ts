import type { DocEntry } from '../../../types/docs.types';
import { CountdownRunningExample, CountdownReadyExample } from './countdown.examples';

export const COUNTDOWN_ENTRY: DocEntry = {
  slug: 'countdown',
  title: 'Countdown',
  description:
    'Cooling-off timer before a risky payment can be sent. Use it with the useCountdown hook.',
  layer: 'molecule',
  examples: [
    { title: 'Running', Preview: CountdownRunningExample },
    { title: 'Ready', Preview: CountdownReadyExample },
  ],
};
