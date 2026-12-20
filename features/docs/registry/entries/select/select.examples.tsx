import { View } from 'react-native';

import { Select } from '@/components/ui/select';

import { DocsSpecimen } from '../../../components/docs-specimen';

const CURRENCIES = [
  { value: 'eur', label: 'Euro (EUR)' },
  { value: 'usd', label: 'US dollar (USD)' },
  { value: 'gbp', label: 'Pound sterling (GBP)' },
];

const PLACEHOLDER = 'Select an option';

export function SelectDefaultExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="Empty" fill>
        <Select options={CURRENCIES} placeholder={PLACEHOLDER} accessibilityLabel="Currency" />
      </DocsSpecimen>
      <DocsSpecimen label="Filled" fill>
        <Select
          options={CURRENCIES}
          defaultValue="eur"
          placeholder={PLACEHOLDER}
          accessibilityLabel="Currency"
        />
      </DocsSpecimen>
    </View>
  );
}

export function SelectStatesExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="Error, empty" fill>
        <Select
          options={CURRENCIES}
          error
          placeholder={PLACEHOLDER}
          accessibilityLabel="Currency"
        />
      </DocsSpecimen>
      <DocsSpecimen label="Error, filled" fill>
        <Select
          options={CURRENCIES}
          error
          defaultValue="eur"
          placeholder={PLACEHOLDER}
          accessibilityLabel="Currency"
        />
      </DocsSpecimen>
      <DocsSpecimen label="Disabled, empty" fill>
        <Select
          options={CURRENCIES}
          disabled
          placeholder={PLACEHOLDER}
          accessibilityLabel="Currency"
        />
      </DocsSpecimen>
      <DocsSpecimen label="Disabled, filled" fill>
        <Select
          options={CURRENCIES}
          disabled
          defaultValue="eur"
          placeholder={PLACEHOLDER}
          accessibilityLabel="Currency"
        />
      </DocsSpecimen>
    </View>
  );
}
