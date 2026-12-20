import { useState } from 'react';
import { View } from 'react-native';

import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

export function SwitchDefaultExample() {
  const [checked, setChecked] = useState(true);

  return (
    <DocsSpecimen label="Interactive">
      <View className="flex-row items-center gap-3">
        <Switch checked={checked} onCheckedChange={setChecked} aria-labelledby="face-id" />
        <Label nativeID="face-id" onPress={() => setChecked(!checked)}>
          Face ID
        </Label>
      </View>
    </DocsSpecimen>
  );
}

export function SwitchDisabledExample() {
  return (
    <View className="flex-row flex-wrap items-end justify-center gap-6">
      <DocsSpecimen label="Off">
        <Switch checked={false} onCheckedChange={noop} accessibilityLabel="Off" />
      </DocsSpecimen>
      <DocsSpecimen label="On">
        <Switch checked onCheckedChange={noop} accessibilityLabel="On" />
      </DocsSpecimen>
      <DocsSpecimen label="Off, disabled">
        <Switch checked={false} onCheckedChange={noop} disabled accessibilityLabel="Off disabled" />
      </DocsSpecimen>
      <DocsSpecimen label="On, disabled">
        <Switch checked onCheckedChange={noop} disabled accessibilityLabel="On disabled" />
      </DocsSpecimen>
    </View>
  );
}
