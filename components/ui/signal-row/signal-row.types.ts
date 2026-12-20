import type { LucideIcon } from 'lucide-react-native';

export type SignalRisk = 'low' | 'medium' | 'high';

export type SignalRowProps = {
  icon: LucideIcon;
  text: string;
  risk: SignalRisk;
  className?: string;
};
