import { ShoppingBag } from 'lucide-react-native';
import { View } from 'react-native';

import { TransactionList, type TransactionListItem } from '@/components/organisms/transaction-list';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

const ITEMS: TransactionListItem[] = [
  {
    id: 'grocer',
    title: 'Grocer Co.',
    subtitle: 'Today, 09:12',
    avatar: { type: 'icon', icon: ShoppingBag },
    trailing: { type: 'amount', amount: '-€84.20', status: 'sent' },
    agentLabel: 'Paid by agent',
    onPress: noop,
  },
  {
    id: 'marco',
    title: 'Marco Bellini',
    subtitle: 'Yesterday',
    avatar: { type: 'initials', initials: 'MB' },
    trailing: { type: 'amount', amount: '+€250.00', status: 'received' },
    onPress: noop,
  },
  {
    id: 'rent',
    title: 'Rent November',
    subtitle: 'Nov 1',
    avatar: { type: 'initials', initials: 'LA' },
    trailing: { type: 'amount', amount: '-€680.00', status: 'failed' },
    onPress: noop,
  },
];

const COPY = {
  title: 'Recent activity',
  emptyTitle: 'No activity yet',
  emptyDescription: 'Your payments will show up here.',
  seeAll: { label: 'See all', onPress: noop },
};

export function TransactionListStatesExample() {
  return (
    <View className="w-full max-w-sm gap-6">
      <DocsSpecimen label="default" fill>
        <TransactionList {...COPY} items={ITEMS} />
      </DocsSpecimen>
      <DocsSpecimen label="loading" fill>
        <TransactionList {...COPY} items={[]} loading />
      </DocsSpecimen>
      <DocsSpecimen label="empty" fill>
        <TransactionList {...COPY} items={[]} />
      </DocsSpecimen>
    </View>
  );
}
