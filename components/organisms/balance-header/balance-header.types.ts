import type { QuickActionProps } from '@/components/ui/quick-action';

export type BalanceHeaderProps = {
  label: string;
  whole: string;
  decimals?: string;
  loading?: boolean;
  hidden?: boolean;
  defaultHidden?: boolean;
  onHiddenChange?: (hidden: boolean) => void;
  actions: QuickActionProps[];
  className?: string;
};
