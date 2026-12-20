import { useState } from 'react';
import { View } from 'react-native';

import { Label } from '@/components/ui/label';
import { Radio } from '@/components/ui/radio';

import { DocsSpecimen } from '../../../components/docs-specimen';

const OPTIONS = ['Standard', 'Instant'];

const noop = () => {};

export function RadioDefaultExample() {
  const [selected, setSelected] = useState(OPTIONS[0]);

  return (
    <DocsSpecimen label="Interactive">
      <View role="radiogroup" className="gap-4">
        <View className="flex-row items-center gap-3">
          <Radio
            checked={selected === 'Standard'}
            onSelect={() => setSelected('Standard')}
            aria-labelledby="Standard"
          />
          <Label nativeID="Standard" onPress={() => setSelected('Standard')}>
            Standard
          </Label>
        </View>
        <View className="flex-row items-center gap-3">
          <Radio
            checked={selected === 'Instant'}
            onSelect={() => setSelected('Instant')}
            aria-labelledby="Instant"
          />
          <Label nativeID="Instant" onPress={() => setSelected('Instant')}>
            Instant
          </Label>
        </View>
      </View>
    </DocsSpecimen>
  );
}

export function RadioDisabledExample() {
  return (
    <View className="flex-row flex-wrap items-end justify-center gap-6">
      <DocsSpecimen label="Unchecked">
        <Radio checked={false} onSelect={noop} accessibilityLabel="Unchecked" />
      </DocsSpecimen>
      <DocsSpecimen label="Checked">
        <Radio checked onSelect={noop} accessibilityLabel="Checked" />
      </DocsSpecimen>
      <DocsSpecimen label="Disabled">
        <Radio checked={false} onSelect={noop} disabled accessibilityLabel="Disabled" />
      </DocsSpecimen>
      <DocsSpecimen label="Checked, disabled">
        <Radio checked onSelect={noop} disabled accessibilityLabel="Checked disabled" />
      </DocsSpecimen>
    </View>
  );
}
