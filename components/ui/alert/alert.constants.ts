import { Info, ShieldCheck, TriangleAlert, type LucideIcon } from 'lucide-react-native';

import type { IconSize, TypographyVariant } from '@/theme';

import type { AlertVariant } from './alert.types';

export const ALERT_TITLE_VARIANT: TypographyVariant = 'base-medium';

export const ALERT_DESCRIPTION_VARIANT: TypographyVariant = 'sm-normal';

export const ALERT_ICON_SIZE: IconSize = 'default';

export const ALERT_ORB_DIAMETER = 20;

export const ALERT_ICON: Record<Exclude<AlertVariant, 'agent'>, LucideIcon> = {
  default: Info,
  'risk-low': ShieldCheck,
  'risk-medium': TriangleAlert,
  'risk-high': TriangleAlert,
  warning: TriangleAlert,
  destructive: TriangleAlert,
};
