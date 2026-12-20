import { View } from 'react-native';

import { Label } from '@/components/ui/label';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function LabelDefaultExample() {
  return (
    <DocsSpecimen label="Default">
      <Label>Email</Label>
    </DocsSpecimen>
  );
}

export function LabelRequiredExample() {
  return (
    <DocsSpecimen label="Required">
      <Label required>Phone number</Label>
    </DocsSpecimen>
  );
}

export function LabelDisabledExample() {
  return (
    <View>
      <DocsSpecimen label="Disabled">
        <Label disabled>Card number</Label>
      </DocsSpecimen>
    </View>
  );
}
