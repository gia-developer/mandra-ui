import type { DocEntry } from '../../../types/docs.types';
import { InputOtpDefaultExample, InputOtpStatesExample } from './input-otp.examples';

export const INPUT_OTP_ENTRY: DocEntry = {
  slug: 'input-otp',
  title: 'Input OTP',
  description:
    'Six digit code field. It reads codes from SMS on iOS and Android and only accepts numbers.',
  layer: 'molecule',
  examples: [
    { title: 'Default', Preview: InputOtpDefaultExample },
    { title: 'States', Preview: InputOtpStatesExample },
  ],
};
