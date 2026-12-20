import { View } from 'react-native';

import { BiometricConfirm } from '@/components/ui/biometric-confirm';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function BiometricConfirmStatesExample() {
  return (
    <View className="w-full flex-row flex-wrap justify-center gap-6">
      <DocsSpecimen label="idle" className="w-full max-w-xs">
        <BiometricConfirm
          state="idle"
          title="Confirm with Face ID"
          description="Look at your phone to approve."
        />
      </DocsSpecimen>
      <DocsSpecimen label="scanning" className="w-full max-w-xs">
        <BiometricConfirm
          state="scanning"
          title="Scanning…"
          description="Hold still for a moment."
        />
      </DocsSpecimen>
      <DocsSpecimen label="success" className="w-full max-w-xs">
        <BiometricConfirm
          state="success"
          title="Approved"
          description="Your payment is on its way."
        />
      </DocsSpecimen>
      <DocsSpecimen label="failed" className="w-full max-w-xs">
        <BiometricConfirm
          state="failed"
          title="Face not recognized"
          description="Try again or use your passcode."
        />
      </DocsSpecimen>
    </View>
  );
}
