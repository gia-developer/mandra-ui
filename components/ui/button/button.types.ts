import type { VariantProps } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import type { PressableProps } from 'react-native';

import type { buttonVariants } from './button.variants';

export type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>['variant']>;

export type ButtonTextSize = 'sm' | 'default' | 'lg';

export type ButtonIconOnlySize = 'icon-sm' | 'icon' | 'icon-lg';

export type ButtonSize = ButtonTextSize | ButtonIconOnlySize;

type ButtonBaseProps = Omit<PressableProps, 'children' | 'disabled'> & {
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
};

export type ButtonWithLabelProps = ButtonBaseProps & {
  size?: ButtonTextSize;
  children: string;
  leadingIcon?: LucideIcon;
  trailingIcon?: LucideIcon;
};

export type ButtonIconOnlyProps = ButtonBaseProps & {
  size: ButtonIconOnlySize;
  icon: LucideIcon;
  accessibilityLabel: string;
};

export type ButtonProps = ButtonWithLabelProps | ButtonIconOnlyProps;

export type ButtonRootProps = Omit<PressableProps, 'children' | 'disabled'> & {
  variant: ButtonVariant;
  size: ButtonSize;
  disabled: boolean;
  loading: boolean;
  className?: string;
  children: ReactNode;
};
