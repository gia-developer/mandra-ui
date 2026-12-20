import { View } from 'react-native';

import { RadioGroup } from '@/components/ui/radio-group';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function RadioGroupDefaultExample() {
  return (
    <View className="w-full max-w-xs">
      <DocsSpecimen label="Checked, unchecked and disabled" fill>
        <RadioGroup
          accessibilityLabel="Transfer speed"
          defaultValue="standard"
          options={[
            { value: 'standard', label: 'Standard', description: 'Free, arrives in 1 to 2 days' },
            { value: 'instant', label: 'Instant', description: '€0.50, arrives in seconds' },
            { value: 'scheduled', label: 'Scheduled', description: 'Pick a date', disabled: true },
          ]}
        />
      </DocsSpecimen>
    </View>
  );
}
