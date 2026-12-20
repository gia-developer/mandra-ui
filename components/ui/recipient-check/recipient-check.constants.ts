import {
  Info,
  LoaderCircle,
  ShieldCheck,
  TriangleAlert,
  X,
  type LucideIcon,
} from 'lucide-react-native';

import type { IconSize, TypographyVariant } from '@/theme';

import type { RecipientCheckResult } from './recipient-check.types';

export const RECIPIENT_NAME_VARIANT: TypographyVariant = 'base-medium';

export const RECIPIENT_ACCOUNT_VARIANT: TypographyVariant = 'sm-normal';

export const RECIPIENT_RESULT_VARIANT: TypographyVariant = 'sm-medium';

export const RECIPIENT_RESULT_ICON_SIZE: IconSize = 'default';

export const RECIPIENT_RESULT_ICON: Record<RecipientCheckResult, LucideIcon> = {
  checking: LoaderCircle,
  match: ShieldCheck,
  'close-match': TriangleAlert,
  'no-match': X,
  unavailable: Info,
};
