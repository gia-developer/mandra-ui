import { ArrowUpRight, Mic, User, X } from 'lucide-react-native';
import { View } from 'react-native';

import { ScamAlert } from '@/components/organisms/scam-alert';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

export function ScamAlertRiskExample() {
  return (
    <View className="w-full max-w-xs">
      <DocsSpecimen label="medium" fill>
        <ScamAlert
          risk="medium"
          title="Check before you pay"
          description="This is a new recipient and the amount is higher than usual."
          signalsTitle="What we noticed"
          signals={[
            { icon: User, text: 'New recipient' },
            { icon: ArrowUpRight, text: 'Amount is higher than usual' },
          ]}
          safeAction={{ label: 'Cancel payment', onPress: noop }}
          continueAction={{ label: 'Continue anyway', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="high" fill>
        <ScamAlert
          risk="high"
          title="This could be a scam"
          description="The account name does not match and you are on a call."
          signalsTitle="What we noticed"
          signals={[
            { icon: X, text: "Name doesn't match the account" },
            { icon: Mic, text: "You're on a phone call" },
            { icon: User, text: 'New recipient' },
          ]}
          safeAction={{ label: 'Cancel payment', onPress: noop }}
          continueAction={{ label: 'Continue anyway', onPress: noop }}
        />
      </DocsSpecimen>
    </View>
  );
}
