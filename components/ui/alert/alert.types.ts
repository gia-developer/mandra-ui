import type { LucideIcon } from 'lucide-react-native';

import type { ActionConfig } from '@/types/action';

export type AlertVariant =
  'default' | 'agent' | 'risk-low' | 'risk-medium' | 'risk-high' | 'warning' | 'destructive';

export type AlertProps = {
  variant?: AlertVariant;
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: ActionConfig;
  className?: string;
};
