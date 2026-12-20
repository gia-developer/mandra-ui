import { cva } from 'class-variance-authority';

export const inputContainerVariants = cva(
  'w-full flex-row items-center rounded-2xl border border-input bg-card',
  {
    variants: {
      size: {
        default: 'h-12 gap-2 px-4',
        lg: 'h-14 gap-3 px-5',
      },
      error: {
        true: 'border-2 border-destructive-border',
        false: '',
      },
      disabled: {
        true: 'opacity-50',
        false: '',
      },
    },
    defaultVariants: {
      size: 'default',
      error: false,
      disabled: false,
    },
  }
);

export const inputFieldClassName =
  'h-full flex-1 text-card-foreground placeholder:text-muted-foreground web:outline-none';
