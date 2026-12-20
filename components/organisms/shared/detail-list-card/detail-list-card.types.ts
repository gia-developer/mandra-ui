import type { BadgeVariant } from '@/components/ui/badge';

export type DetailItem = {
  label: string;
  value: string;
  badge?: BadgeVariant;
};

export type DetailListCardProps = {
  rows: DetailItem[];
  className?: string;
};
