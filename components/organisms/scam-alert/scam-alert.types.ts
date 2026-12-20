import type { LucideIcon } from 'lucide-react-native';

import type { ActionConfig } from '@/types/action';

export type ScamRisk = 'medium' | 'high';

export type ScamSignal = {
  icon: LucideIcon;
  text: string;
};

export type ScamAlertProps = {
  risk: ScamRisk;
  title: string;
  description: string;
  signalsTitle: string;
  signals: ScamSignal[];
  safeAction?: ActionConfig;
  continueAction?: ActionConfig;
  className?: string;
};
