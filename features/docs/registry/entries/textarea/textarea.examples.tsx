import { View } from 'react-native';

import { Textarea } from '@/components/ui/textarea';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function TextareaDefaultExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="Default" fill>
        <Textarea placeholder="Add a note for this payment" />
      </DocsSpecimen>
      <DocsSpecimen label="Filled" fill>
        <Textarea defaultValue="Dinner on Friday" />
      </DocsSpecimen>
    </View>
  );
}

export function TextareaStatesExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="Error" fill>
        <Textarea error defaultValue="This note is too long" />
      </DocsSpecimen>
      <DocsSpecimen label="Disabled" fill>
        <Textarea disabled placeholder="Disabled" />
      </DocsSpecimen>
    </View>
  );
}
