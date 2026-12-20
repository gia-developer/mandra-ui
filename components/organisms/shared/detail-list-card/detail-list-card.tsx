import { Card } from '@/components/ui/card';
import { DetailRow } from '@/components/ui/detail-row';

import type { DetailListCardProps } from './detail-list-card.types';

export function DetailListCard({ rows, className }: DetailListCardProps) {
  return (
    <Card className={className} contentClassName="gap-0 px-4 py-1">
      {rows.map((row, index) => (
        <DetailRow
          key={row.label}
          label={row.label}
          value={row.value}
          badge={row.badge}
          separator={index < rows.length - 1}
        />
      ))}
    </Card>
  );
}
