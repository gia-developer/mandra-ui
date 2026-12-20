import { View } from 'react-native';

import { Tabs } from '@/components/ui/tabs';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function TabsDefaultExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="2 options" fill>
        <Tabs
          accessibilityLabel="Period"
          options={[
            { value: 'week', label: 'Week' },
            { value: 'month', label: 'Month' },
          ]}
        />
      </DocsSpecimen>
      <DocsSpecimen label="3 options" fill>
        <Tabs
          accessibilityLabel="Activity"
          options={[
            { value: 'all', label: 'All' },
            { value: 'in', label: 'Money in' },
            { value: 'out', label: 'Money out' },
          ]}
        />
      </DocsSpecimen>
    </View>
  );
}
