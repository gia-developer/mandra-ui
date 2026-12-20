import { View } from 'react-native';

import { InputOtp } from '@/components/ui/input-otp';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function InputOtpDefaultExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="Empty, tap to type" fill>
        <InputOtp accessibilityLabel="Verification code" />
      </DocsSpecimen>
    </View>
  );
}

export function InputOtpStatesExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="Typing" fill>
        <InputOtp defaultValue="482" autoFocus accessibilityLabel="Typing code" />
      </DocsSpecimen>
      <DocsSpecimen label="Filled" fill>
        <InputOtp defaultValue="482916" accessibilityLabel="Filled code" />
      </DocsSpecimen>
      <DocsSpecimen label="Error" fill>
        <InputOtp defaultValue="482910" error accessibilityLabel="Wrong code" />
      </DocsSpecimen>
      <DocsSpecimen label="Disabled" fill>
        <InputOtp disabled accessibilityLabel="Disabled code" />
      </DocsSpecimen>
    </View>
  );
}
