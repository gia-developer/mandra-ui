import { Check, Inbox, TriangleAlert, WifiOff, X, type LucideIcon } from 'lucide-react-native';

import type { IconSize, Tone, TypographyVariant } from '@/theme';

import type { StateMessageVariant } from './state-message.types';

export const STATE_MESSAGE_TITLE_VARIANT: TypographyVariant = 'xl-semibold';

export const STATE_MESSAGE_DESCRIPTION_VARIANT: TypographyVariant = 'sm-normal';

export const STATE_MESSAGE_ICON_SIZE: IconSize = 'xl';

export const STATE_MESSAGE_ICON: Record<StateMessageVariant, { icon: LucideIcon; tone: Tone }> = {
  empty: { icon: Inbox, tone: 'default' },
  error: { icon: TriangleAlert, tone: 'destructive' },
  offline: { icon: WifiOff, tone: 'warning' },
  'payment-failed': { icon: X, tone: 'destructive' },
  success: { icon: Check, tone: 'success' },
};
