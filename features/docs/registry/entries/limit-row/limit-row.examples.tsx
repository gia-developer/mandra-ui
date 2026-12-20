import { useState } from 'react';
import { View } from 'react-native';

import { LimitRow } from '@/components/ui/limit-row';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

export function LimitRowControlsExample() {
  const [allowed, setAllowed] = useState(true);

  return (
    <View className="w-full max-w-sm gap-6">
      <DocsSpecimen label="switch" fill>
        <LimitRow
          title="Groceries"
          description="Allowed to buy"
          control={{ type: 'switch', checked: allowed, onCheckedChange: setAllowed }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="value" fill>
        <LimitRow
          title="Monthly limit"
          description="Resets on the 1st"
          control={{ type: 'value', value: '€200', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="progress, with separator" fill>
        <LimitRow
          title="Spent this month"
          description="€150 of €200"
          control={{ type: 'progress', value: 75 }}
          separator
        />
      </DocsSpecimen>
    </View>
  );
}
