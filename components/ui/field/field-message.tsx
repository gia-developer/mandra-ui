import { TriangleAlert } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { FIELD_ERROR_ICON_SIZE, FIELD_MESSAGE_VARIANT } from './field.constants';

type FieldMessageProps = {
  id: string;
  message: string;
  error: boolean;
  disabled: boolean;
};

export function FieldMessage({ id, message, error, disabled }: FieldMessageProps) {
  return (
    <View
      className={cn('flex-row items-center gap-1', disabled && 'opacity-50')}
      role={error ? 'alert' : undefined}>
      {error ? <Icon as={TriangleAlert} size={FIELD_ERROR_ICON_SIZE} tone="destructive" /> : null}
      <Text nativeID={id} variant={FIELD_MESSAGE_VARIANT} tone={error ? 'destructive' : 'muted'}>
        {message}
      </Text>
    </View>
  );
}
