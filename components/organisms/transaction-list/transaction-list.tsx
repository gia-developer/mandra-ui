import { View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ListItem } from '@/components/ui/list-item';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { TransactionListEmpty } from './transaction-list-empty';
import {
  TRANSACTION_LIST_SKELETON_ROWS,
  TRANSACTION_LIST_TITLE_VARIANT,
} from './transaction-list.constants';
import type { TransactionListProps } from './transaction-list.types';
import { TransactionSkeletonRow } from './transaction-skeleton-row';

export function TransactionList({
  title,
  items,
  loading = false,
  seeAll,
  emptyTitle,
  emptyDescription,
  className,
}: TransactionListProps) {
  const empty = !loading && items.length === 0;

  return (
    <View className={cn('w-full gap-3', className)}>
      <View className="min-h-11 w-full flex-row items-center justify-between">
        <Text variant={TRANSACTION_LIST_TITLE_VARIANT} role="heading">
          {title}
        </Text>
        {seeAll && !empty ? (
          <Button variant="link" size="sm" onPress={seeAll.onPress}>
            {seeAll.label}
          </Button>
        ) : null}
      </View>
      <Card contentClassName={empty ? 'items-center gap-3 p-8' : 'gap-0 px-0 py-1'}>
        {loading
          ? Array.from({ length: TRANSACTION_LIST_SKELETON_ROWS }, (_, index) => (
              <TransactionSkeletonRow key={index} />
            ))
          : null}
        {empty ? <TransactionListEmpty title={emptyTitle} description={emptyDescription} /> : null}
        {!loading
          ? items.map(({ id, ...item }, index) => (
              <ListItem key={id} {...item} separator={index < items.length - 1} />
            ))
          : null}
      </Card>
    </View>
  );
}
