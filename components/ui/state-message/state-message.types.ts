import type { ActionConfig } from '@/types/action';

export type StateMessageVariant = 'empty' | 'error' | 'offline' | 'payment-failed' | 'success';

export type StateMessageProps = {
  variant: StateMessageVariant;
  title: string;
  description?: string;
  primaryAction?: ActionConfig;
  secondaryAction?: ActionConfig;
  className?: string;
};
