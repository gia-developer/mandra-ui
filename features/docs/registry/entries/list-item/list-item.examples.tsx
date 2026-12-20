import { CreditCard } from 'lucide-react-native';
import { View } from 'react-native';

import { ListItem } from '@/components/ui/list-item';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

export function ListItemAmountsExample() {
  return (
    <View className="w-full max-w-sm gap-4">
      <DocsSpecimen label="amount-sent, with agent badge" fill>
        <ListItem
          title="Grocer Co."
          subtitle="Today, 09:41"
          avatar={{ type: 'initials', initials: 'GC' }}
          trailing={{ type: 'amount', amount: '−€84.20', status: 'sent' }}
          agentLabel="Agent"
          onPress={noop}
        />
      </DocsSpecimen>
      <DocsSpecimen label="amount-received" fill>
        <ListItem
          title="Marta Blanco"
          subtitle="Yesterday"
          avatar={{ type: 'initials', initials: 'MB' }}
          trailing={{ type: 'amount', amount: '+€120.00', status: 'received' }}
          onPress={noop}
        />
      </DocsSpecimen>
      <DocsSpecimen label="amount-pending" fill>
        <ListItem
          title="City Gym"
          subtitle="Monthly plan"
          avatar={{ type: 'initials', initials: 'CG' }}
          trailing={{ type: 'amount', amount: '−€39.00', status: 'pending' }}
          onPress={noop}
        />
      </DocsSpecimen>
      <DocsSpecimen label="amount-reversed" fill>
        <ListItem
          title="Airline refund"
          subtitle="Dec 2"
          avatar={{ type: 'initials', initials: 'AR' }}
          trailing={{ type: 'amount', amount: '−€680.00', status: 'reversed' }}
          onPress={noop}
        />
      </DocsSpecimen>
      <DocsSpecimen label="amount-failed" fill>
        <ListItem
          title="Online store"
          subtitle="Dec 1"
          avatar={{ type: 'initials', initials: 'OS' }}
          trailing={{ type: 'amount', amount: '−€15.99', status: 'failed' }}
          onPress={noop}
        />
      </DocsSpecimen>
    </View>
  );
}

export function ListItemNavigationExample() {
  return (
    <View className="w-full max-w-sm gap-4">
      <DocsSpecimen label="chevron, with separator" fill>
        <ListItem
          title="Cards"
          subtitle="2 active"
          avatar={{ type: 'icon', icon: CreditCard }}
          trailing={{ type: 'chevron' }}
          onPress={noop}
          separator
        />
      </DocsSpecimen>
      <DocsSpecimen label="none" fill>
        <ListItem
          title="Marta Blanco"
          subtitle="ES12 3456 7890"
          avatar={{ type: 'initials', initials: 'MB' }}
        />
      </DocsSpecimen>
    </View>
  );
}
