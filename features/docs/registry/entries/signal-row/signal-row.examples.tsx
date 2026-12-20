import { Clock, User, UserX } from 'lucide-react-native';
import { View } from 'react-native';

import { SignalRow } from '@/components/ui/signal-row';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function SignalRowRiskExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="low" fill>
        <SignalRow risk="low" icon={User} text="You have paid this person before" />
      </DocsSpecimen>
      <DocsSpecimen label="medium" fill>
        <SignalRow risk="medium" icon={Clock} text="The account was opened this week" />
      </DocsSpecimen>
      <DocsSpecimen label="high" fill>
        <SignalRow risk="high" icon={UserX} text="The name does not match the account" />
      </DocsSpecimen>
    </View>
  );
}
