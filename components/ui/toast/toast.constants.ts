import { Check, Info, TriangleAlert, type LucideIcon } from 'lucide-react-native';

import type { IconSize, Tone, TypographyVariant } from '@/theme';

import type { ToastVariant } from './toast.types';

export const TOAST_TITLE_VARIANT: TypographyVariant = 'base-medium';

export const TOAST_DESCRIPTION_VARIANT: TypographyVariant = 'sm-normal';

export const TOAST_ICON_SIZE: IconSize = 'default';

export const TOAST_ORB_DIAMETER = 20;

export const TOAST_ICON: Record<
  Exclude<ToastVariant, 'agent'>,
  { icon: LucideIcon; tone: Tone }
> = {
  default: { icon: Info, tone: 'default' },
  success: { icon: Check, tone: 'success' },
  destructive: { icon: TriangleAlert, tone: 'destructive' },
};
