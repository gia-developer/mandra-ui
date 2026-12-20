import type { LucideIcon } from 'lucide-react-native';

export type TabBarItemValue = {
  value: string;
  label: string;
} & ({ type?: 'icon'; icon: LucideIcon } | { type: 'orb' });

export type TabBarProps = {
  items: TabBarItemValue[];
  value: string;
  onValueChange: (value: string) => void;
  accessibilityLabel?: string;
  className?: string;
};

export type TabBarItemProps = {
  item: TabBarItemValue;
  active: boolean;
  onPress: () => void;
};
