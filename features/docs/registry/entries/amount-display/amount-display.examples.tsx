import { View } from 'react-native';

import { AmountDisplay } from '@/components/ui/amount-display';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function AmountDisplaySizesExample() {
  return (
    <View className="w-full max-w-sm gap-8">
      <DocsSpecimen label="default, visible" fill>
        <AmountDisplay label="Available balance" whole="€12,480" decimals=".50" />
      </DocsSpecimen>
      <DocsSpecimen label="lg, visible" fill>
        <AmountDisplay label="Available balance" whole="€12,480" decimals=".50" size="lg" />
      </DocsSpecimen>
    </View>
  );
}

export function AmountDisplayCenteredExample() {
  return (
    <View className="w-full max-w-sm gap-8">
      <DocsSpecimen label="center, visible">
        <AmountDisplay label="Available balance" whole="€12,480" decimals=".50" align="center" />
      </DocsSpecimen>
      <DocsSpecimen label="center, hidden">
        <AmountDisplay
          label="Available balance"
          whole="€12,480"
          decimals=".50"
          align="center"
          defaultHidden
        />
      </DocsSpecimen>
    </View>
  );
}
