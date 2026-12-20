import type { DocEntry } from '../../../types/docs.types';
import { StateMessageVariantsExample } from './state-message.examples';

export const STATE_MESSAGE_ENTRY: DocEntry = {
  slug: 'state-message',
  title: 'State message',
  description:
    'Full screen message for empty, error, offline and result states, with one or two actions.',
  layer: 'molecule',
  examples: [{ title: 'Variants', Preview: StateMessageVariantsExample }],
};
