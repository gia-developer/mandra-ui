import type { LucideIcon } from 'lucide-react-native';

export type IconButtonProps = {
  icon: LucideIcon;
  label: string;
  onPress: () => void;
  className?: string;
};
