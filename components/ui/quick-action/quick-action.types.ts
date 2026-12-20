import type { LucideIcon } from 'lucide-react-native';

type QuickActionBaseProps = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  className?: string;
};

export type QuickActionProps = QuickActionBaseProps &
  ({ type?: 'icon'; icon: LucideIcon } | { type: 'orb' });
