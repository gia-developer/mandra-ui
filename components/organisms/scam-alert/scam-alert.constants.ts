import type { AlertVariant } from '@/components/ui/alert';
import type { ButtonVariant } from '@/components/ui/button';

import type { ScamRisk } from './scam-alert.types';

export const SCAM_ALERT_VARIANT: Record<ScamRisk, AlertVariant> = {
  medium: 'risk-medium',
  high: 'risk-high',
};

export const SCAM_CONTINUE_VARIANT: Record<ScamRisk, ButtonVariant> = {
  medium: 'outline',
  high: 'destructive',
};
