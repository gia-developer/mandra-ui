import { View } from 'react-native';

import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { DETAIL_ROW_LABEL_VARIANT, DETAIL_ROW_VALUE_VARIANT } from './detail-row.constants';
import type { DetailRowProps } from './detail-row.types';

export function DetailRow({ label, value, badge, separator = true, className }: DetailRowProps) {
  return (
    <View className={cn('w-full', className)}>
      <View className="min-h-11 w-full flex-row items-center justify-between gap-4">
        <Text variant={DETAIL_ROW_LABEL_VARIANT} tone="muted">
          {label}
        </Text>
        {badge ? (
          <Badge variant={badge} className="self-center">
            {value}
          </Badge>
        ) : (
          <Text variant={DETAIL_ROW_VALUE_VARIANT} className="shrink text-right">
            {value}
          </Text>
        )}
      </View>
      {separator ? <Separator /> : null}
    </View>
  );
}
