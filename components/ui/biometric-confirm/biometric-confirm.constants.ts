import { Check, ScanFace, type LucideIcon } from 'lucide-react-native';

import type { IconSize, Tone, TypographyVariant } from '@/theme';

import type { BiometricState } from './biometric-confirm.types';

export const BIOMETRIC_TITLE_VARIANT: TypographyVariant = 'xl-semibold';

export const BIOMETRIC_DESCRIPTION_VARIANT: TypographyVariant = 'sm-normal';

export const BIOMETRIC_ICON_SIZE: IconSize = '2xl';

export const BIOMETRIC_ICON: Record<BiometricState, { icon: LucideIcon; tone: Tone }> = {
  idle: { icon: ScanFace, tone: 'default' },
  scanning: { icon: ScanFace, tone: 'primary' },
  success: { icon: Check, tone: 'success' },
  failed: { icon: ScanFace, tone: 'destructive' },
};
