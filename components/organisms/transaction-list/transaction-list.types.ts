import type { ListItemProps } from '@/components/ui/list-item';
import type { ActionConfig } from '@/types/action';

export type TransactionListItem = Omit<ListItemProps, 'separator' | 'className'> & {
  id: string;
};

export type TransactionListProps = {
  title: string;
  items: TransactionListItem[];
  loading?: boolean;
  seeAll?: ActionConfig;
  emptyTitle: string;
  emptyDescription: string;
  className?: string;
};
