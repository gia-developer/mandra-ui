import type { ReactNode } from 'react';
import type { ViewProps } from 'react-native';

export type CardVariant = 'default' | 'backdrop' | 'backdrop-inverted';

export type CardSize = 'default' | 'lg';

export type CardProps = ViewProps & {
  variant?: CardVariant;
  size?: CardSize;
  className?: string;
  contentClassName?: string;
  children: ReactNode;
};

export type CardSectionProps = ViewProps & {
  className?: string;
  children: ReactNode;
};

export type CardTextProps = {
  children: string;
  className?: string;
};

export type CardContextValue = {
  variant: CardVariant;
  size: CardSize;
};
