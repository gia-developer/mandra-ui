import { CreditCard } from 'lucide-react-native';
import { useMemo } from 'react';

import type { TransactionListItem } from '@/components/organisms/transaction-list';

import {
  TEMPLATE_ACME,
  TEMPLATE_AGENT,
  TEMPLATE_GROCERIES,
  TEMPLATE_MARCO,
} from '../constants/template-data';
import { TEMPLATE_FLOW } from '../constants/template-flows';
import { useTemplateNav } from '../context/template-nav.context';

export type TemplateTransactionId = 'rent' | 'salary' | 'groceries';

export function useTemplateTransactions(ids: readonly TemplateTransactionId[]) {
  const nav = useTemplateNav();
  const key = ids.join(',');

  return useMemo(() => {
    const all: Record<TemplateTransactionId, TransactionListItem> = {
      rent: {
        id: 'rent',
        title: TEMPLATE_MARCO.name,
        subtitle: 'Rent, November',
        avatar: { type: 'initials', initials: TEMPLATE_MARCO.initials },
        trailing: { type: 'amount', amount: '−€680.00', status: 'sent' },
        onPress: () => nav.goTo(TEMPLATE_FLOW.transactionDetail, '33'),
      },
      salary: {
        id: 'salary',
        title: TEMPLATE_ACME.name,
        subtitle: 'Salary',
        avatar: { type: 'icon', icon: CreditCard },
        trailing: { type: 'amount', amount: '+€2,400.00', status: 'received' },
        onPress: () => nav.goTo(TEMPLATE_FLOW.transactionDetail, '34'),
      },
      groceries: {
        id: 'groceries',
        title: TEMPLATE_GROCERIES.store,
        subtitle: 'Weekly groceries',
        avatar: { type: 'orb' },
        trailing: { type: 'amount', amount: '−€84.20', status: 'sent' },
        agentLabel: TEMPLATE_AGENT.name,
        onPress: () => nav.goTo(TEMPLATE_FLOW.agentPayment, '10'),
      },
    };
    return key.split(',').map((id) => all[id as TemplateTransactionId]);
  }, [key, nav]);
}
