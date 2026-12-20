import { View } from 'react-native';

import {
  TransactionDetail,
  type TransactionDetailRow,
} from '@/components/organisms/transaction-detail';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

const DETAILS: TransactionDetailRow[] = [
  { label: 'To', value: 'Marco Bellini' },
  { label: 'Date', value: 'Nov 14, 09:12' },
  { label: 'Reference', value: 'RENT-NOV' },
  { label: 'Transaction ID', value: 'TX-48210' },
];

const BASE = {
  avatar: { type: 'initials', initials: 'MB' } as const,
  amountLabel: 'Sent to Marco Bellini',
  whole: '€680',
  decimals: '.00',
  details: DETAILS,
};

export function TransactionDetailStatusesExample() {
  return (
    <View className="w-full max-w-sm">
      <DocsSpecimen label="sent, paid by agent" fill>
        <TransactionDetail
          {...BASE}
          status="sent"
          paidBy={{
            label: 'Paid by',
            name: 'Shopping Agent',
            company: 'by Acme AI',
            status: 'verified',
          }}
          action={{ label: 'Send again', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="received" fill>
        <TransactionDetail
          {...BASE}
          status="received"
          amountLabel="From Marco Bellini"
          whole="+€250"
        />
      </DocsSpecimen>
      <DocsSpecimen label="reverted" fill>
        <TransactionDetail
          {...BASE}
          status="reverted"
          notice={{
            title: 'Payment reversed',
            description: 'The money is back in your account.',
          }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="failed" fill>
        <TransactionDetail
          {...BASE}
          status="failed"
          notice={{ title: 'Payment failed', description: 'Your bank declined it.' }}
          action={{ label: 'Try again', variant: 'default', onPress: noop }}
        />
      </DocsSpecimen>
    </View>
  );
}

export function TransactionDetailLoadingExample() {
  return (
    <View className="w-full max-w-sm">
      <DocsSpecimen label="loading" fill>
        <TransactionDetail loading />
      </DocsSpecimen>
    </View>
  );
}
