import { ArrowUpRight } from 'lucide-react-native';
import { View } from 'react-native';

import { QuickAction } from '@/components/ui/quick-action';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

export function QuickActionDefaultExample() {
  return (
    <View className="flex-row flex-wrap justify-center gap-4">
      <DocsSpecimen label="icon">
        <QuickAction label="Send" icon={ArrowUpRight} onPress={noop} />
      </DocsSpecimen>
      <DocsSpecimen label="orb">
        <QuickAction label="Agent" type="orb" onPress={noop} />
      </DocsSpecimen>
    </View>
  );
}

export function QuickActionDisabledExample() {
  return (
    <View className="flex-row flex-wrap justify-center gap-4">
      <DocsSpecimen label="icon, disabled">
        <QuickAction label="Send" icon={ArrowUpRight} disabled />
      </DocsSpecimen>
      <DocsSpecimen label="orb, disabled">
        <QuickAction label="Agent" type="orb" disabled />
      </DocsSpecimen>
    </View>
  );
}
