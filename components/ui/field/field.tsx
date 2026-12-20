import { View } from 'react-native';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toSlug } from '@/lib/string';
import { cn } from '@/lib/utils';

import { FieldMessage } from './field-message';
import type { FieldProps } from './field.types';

export function Field({
  label,
  message,
  error = false,
  disabled = false,
  required = false,
  fieldClassName,
  id,
  ...inputProps
}: FieldProps) {
  const baseId = id ?? `field-${toSlug(label)}`;
  const labelId = `${baseId}-label`;
  const messageId = `${baseId}-message`;

  return (
    <View className={cn('w-full gap-2', fieldClassName)}>
      <Label nativeID={labelId} required={required} disabled={disabled}>
        {label}
      </Label>
      <Input
        aria-labelledby={labelId}
        aria-describedby={message ? messageId : undefined}
        aria-required={required}
        error={error}
        disabled={disabled}
        {...inputProps}
      />
      {message ? (
        <FieldMessage id={messageId} message={message} error={error} disabled={disabled} />
      ) : null}
    </View>
  );
}
