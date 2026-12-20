import type { DocEntry } from '../../../types/docs.types';
import { BiometricConfirmStatesExample } from './biometric-confirm.examples';

export const BIOMETRIC_CONFIRM_ENTRY: DocEntry = {
  slug: 'biometric-confirm',
  title: 'Biometric confirm',
  description:
    'Feedback while Face ID or fingerprint approves a payment. Changes are announced to screen readers.',
  layer: 'molecule',
  examples: [{ title: 'States', Preview: BiometricConfirmStatesExample }],
};
