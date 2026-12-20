import { ArrowDownLeft, ArrowUpRight, Bell, CreditCard } from 'lucide-react-native';

import { BalanceHeader } from '@/components/organisms/balance-header';
import { TopBar } from '@/components/organisms/top-bar';
import { TransactionList } from '@/components/organisms/transaction-list';

import { TemplateScreen } from '../components/template-screen';
import { TemplateTabBar } from '../components/template-tab-bar';
import { TEMPLATE_BALANCE, TEMPLATE_USER } from '../constants/template-data';
import { TEMPLATE_FLOW } from '../constants/template-flows';
import { TEMPLATE_LABELS } from '../constants/template-labels';
import { TEMPLATE_BODY } from '../constants/template-layout';
import { useTemplateNav } from '../context/template-nav.context';
import { useTemplateTransactions } from '../hooks/use-template-transactions';
import type { HomeScreenProps } from './screens.types';

const RECENT = ['rent', 'salary', 'groceries'] as const;

export function HomeScreen({
  defaultHidden = false,
  loading = false,
  empty = false,
  recent = RECENT,
  notice,
  banner,
  toast,
  overlay,
}: HomeScreenProps) {
  const nav = useTemplateNav();
  const items = useTemplateTransactions(recent);

  return (
    <TemplateScreen
      bodyClassName={TEMPLATE_BODY.tabs}
      topBar={
        <TopBar
          variant="home"
          greeting={TEMPLATE_USER.greeting}
          name={TEMPLATE_USER.name}
          initials={TEMPLATE_USER.initials}
          action={{
            icon: Bell,
            accessibilityLabel: TEMPLATE_LABELS.notifications,
            onPress: () => nav.goTo(TEMPLATE_FLOW.notificationsAndSettings),
          }}
        />
      }
      banner={banner}
      toast={toast}
      overlay={overlay}
      tabBar={<TemplateTabBar value="home" />}>
      {notice}
      <BalanceHeader
        label={TEMPLATE_BALANCE.label}
        whole={empty ? '€0' : TEMPLATE_BALANCE.whole}
        decimals={empty ? '.00' : TEMPLATE_BALANCE.decimals}
        defaultHidden={defaultHidden}
        loading={loading}
        actions={[
          {
            label: 'Send',
            icon: ArrowUpRight,
            onPress: () => nav.goTo(TEMPLATE_FLOW.sendMoney),
          },
          {
            label: 'Request',
            icon: ArrowDownLeft,
            onPress: () => nav.goTo(TEMPLATE_FLOW.receiveAndRequest, '42'),
          },
          { label: 'Cards', icon: CreditCard, onPress: () => nav.goTo(TEMPLATE_FLOW.cards) },
          {
            label: 'Agents',
            type: 'orb',
            onPress: () => nav.goTo(TEMPLATE_FLOW.agentControl),
          },
        ]}
      />
      <TransactionList
        title="Recent activity"
        items={empty ? [] : items}
        loading={loading}
        seeAll={{ label: 'See all', onPress: () => nav.goTo(TEMPLATE_FLOW.history) }}
        emptyTitle="No activity yet"
        emptyDescription="Your payments and transfers will show up here."
      />
    </TemplateScreen>
  );
}
