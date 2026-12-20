import { Pressable } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

import type { IconButtonProps } from './icon-button.types';

export function IconButton({ icon, label, onPress, className }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className={cn(
        'h-11 w-11 items-center justify-center rounded-full active:bg-pressed web:hover:bg-accent md:h-10 md:w-10',
        className
      )}>
      <Icon as={icon} />
    </Pressable>
  );
}
