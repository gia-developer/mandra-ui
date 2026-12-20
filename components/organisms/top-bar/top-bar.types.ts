import type { LucideIcon } from 'lucide-react-native';

export type TopBarIconAction = {
  icon: LucideIcon;
  accessibilityLabel: string;
  onPress: () => void;
};

export type TopBarProps =
  | {
      variant: 'home';
      greeting: string;
      name: string;
      initials: string;
      action?: TopBarIconAction;
      className?: string;
    }
  | {
      variant: 'page';
      title: string;
      onBack?: () => void;
      backLabel?: string;
      action?: TopBarIconAction;
      className?: string;
    }
  | {
      variant: 'modal';
      title: string;
      onClose: () => void;
      closeLabel?: string;
      className?: string;
    };
