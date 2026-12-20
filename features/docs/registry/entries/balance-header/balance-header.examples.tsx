import { ArrowDownLeft, ArrowUpRight, Plus } from 'lucide-react-native';
import { View } from 'react-native';

import { BalanceHeader } from '@/components/organisms/balance-header';
import type { QuickActionProps } from '@/components/ui/quick-action';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

const ACTIONS: QuickActionProps[] = [
  { label: 'Send', icon: ArrowUpRight, onPress: noop },
  { label: 'Request', icon: ArrowDownLeft, onPress: noop },
  { label: 'Top up', icon: Plus, onPress: noop },
  { label: 'Agent', type: 'orb', onPress: noop },
];

export function BalanceHeaderStatesExample() {
  return (
    <View className="w-full max-w-sm gap-6">
      <DocsSpecimen label="default" fill>
        <BalanceHeader label="Total balance" whole="€12,480" decimals=".50" actions={ACTIONS} />
      </DocsSpecimen>
      <DocsSpecimen label="hidden" fill>
        <BalanceHeader
          label="Total balance"
          whole="€12,480"
          decimals=".50"
          defaultHidden
          actions={ACTIONS}
        />
      </DocsSpecimen>
      <DocsSpecimen label="loading" fill>
        <BalanceHeader label="Total balance" whole="" loading actions={ACTIONS} />
      </DocsSpecimen>
    </View>
  );
}
