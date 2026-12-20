import { View } from 'react-native';

import { Field } from '@/components/ui/field';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function FieldDefaultExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="default, with message" fill>
        <Field
          label="Email"
          placeholder="name@email.com"
          message="We will send the receipt here."
        />
      </DocsSpecimen>
      <DocsSpecimen label="lg, required" fill>
        <Field label="Full name" required size="lg" placeholder="As shown on your ID" />
      </DocsSpecimen>
    </View>
  );
}

export function FieldStatesExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="Error" fill>
        <Field
          label="IBAN"
          defaultValue="ES12 3456"
          error
          message="Check the IBAN and try again."
        />
      </DocsSpecimen>
      <DocsSpecimen label="Disabled" fill>
        <Field
          label="Reference"
          disabled
          placeholder="Not editable"
          message="Set by the merchant."
        />
      </DocsSpecimen>
    </View>
  );
}
