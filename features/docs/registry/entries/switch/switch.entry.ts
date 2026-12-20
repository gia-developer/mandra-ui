import type { DocEntry } from '../../../types/docs.types';
import { SwitchDefaultExample, SwitchDisabledExample } from './switch.examples';

export const SWITCH_ENTRY: DocEntry = {
  slug: 'switch',
  title: 'Switch',
  description: 'Turns a setting on or off right away. The thumb slides with a short animation.',
  layer: 'atom',
  examples: [
    { title: 'Default', Preview: SwitchDefaultExample },
    { title: 'States', Preview: SwitchDisabledExample },
  ],
};
