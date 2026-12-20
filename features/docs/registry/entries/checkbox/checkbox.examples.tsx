import { useState } from 'react';
import { View } from 'react-native';

import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

export function CheckboxDefaultExample() {
  const [checked, setChecked] = useState(true);

  return (
    <DocsSpecimen label="Interactive">
      <View className="flex-row items-center gap-3">
        <Checkbox checked={checked} onCheckedChange={setChecked} aria-labelledby="terms" />
        <Label nativeID="terms" onPress={() => setChecked(!checked)}>
          Accept terms
        </Label>
      </View>
    </DocsSpecimen>
  );
}

export function CheckboxStatesExample() {
  return (
    <View className="flex-row flex-wrap items-end justify-center gap-6">
      <DocsSpecimen label="Unchecked">
        <Checkbox checked={false} onCheckedChange={noop} accessibilityLabel="Unchecked" />
      </DocsSpecimen>
      <DocsSpecimen label="Checked">
        <Checkbox checked onCheckedChange={noop} accessibilityLabel="Checked" />
      </DocsSpecimen>
      <DocsSpecimen label="Error">
        <Checkbox checked={false} onCheckedChange={noop} error accessibilityLabel="Error" />
      </DocsSpecimen>
      <DocsSpecimen label="Disabled">
        <Checkbox checked={false} onCheckedChange={noop} disabled accessibilityLabel="Disabled" />
      </DocsSpecimen>
      <DocsSpecimen label="Checked, disabled">
        <Checkbox checked onCheckedChange={noop} disabled accessibilityLabel="Checked disabled" />
      </DocsSpecimen>
    </View>
  );
}
