import type { DocEntry } from '../../../types/docs.types';
import { BalanceHeaderStatesExample } from './balance-header.examples';

export const BALANCE_HEADER_ENTRY: DocEntry = {
  slug: 'balance-header',
  title: 'Balance header',
  description: 'Total balance over the backdrop card with the main quick actions below it.',
  layer: 'organism',
  examples: [{ title: 'States', Preview: BalanceHeaderStatesExample }],
};
