import { View } from 'react-native';

import { Backdrop } from '@/components/ui/backdrop';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { CARD_BACKDROP_GLOW, CARD_DESCRIPTION_VARIANT, CARD_TITLE_VARIANT } from './card.constants';
import { CardContext, useCardContext } from './card.context';
import type { CardProps, CardSectionProps, CardTextProps } from './card.types';
import {
  cardBackdropClassName,
  cardContentVariants,
  cardPlaceholderClassName,
  cardVariants,
} from './card.variants';

export function Card({
  variant = 'default',
  size = 'default',
  className,
  contentClassName,
  children,
  ...props
}: CardProps) {
  const content = (
    <View className={cn(cardContentVariants({ size }), contentClassName)} {...props}>
      {children}
    </View>
  );

  return (
    <CardContext.Provider value={{ variant, size }}>
      {variant === 'default' ? (
        <View className={cn(cardVariants({ size }), className)}>{content}</View>
      ) : (
        <Backdrop
          glow={CARD_BACKDROP_GLOW[variant]}
          className={cn(cardBackdropClassName, className)}>
          {content}
        </Backdrop>
      )}
    </CardContext.Provider>
  );
}

export function CardHeader({ className, children, ...props }: CardSectionProps) {
  return (
    <View className={cn('w-full gap-1', className)} {...props}>
      {children}
    </View>
  );
}

export function CardTitle({ className, children }: CardTextProps) {
  return (
    <Text
      variant={CARD_TITLE_VARIANT}
      role="heading"
      className={cn('text-card-foreground', className)}>
      {children}
    </Text>
  );
}

export function CardDescription({ className, children }: CardTextProps) {
  const { variant } = useCardContext();

  return (
    <Text
      variant={CARD_DESCRIPTION_VARIANT}
      tone={variant === 'default' ? 'muted' : 'default'}
      className={className}>
      {children}
    </Text>
  );
}

export function CardFooter({ className, children, ...props }: CardSectionProps) {
  return (
    <View className={cn('w-full gap-3', className)} {...props}>
      {children}
    </View>
  );
}

export function CardPlaceholder({ children, className }: CardTextProps) {
  return (
    <View className={cn(cardPlaceholderClassName, className)}>
      <Text variant={CARD_DESCRIPTION_VARIANT} tone="muted">
        {children}
      </Text>
    </View>
  );
}
