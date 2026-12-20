import { cva } from 'class-variance-authority';

export const textareaVariants = cva(
  'min-h-28 w-full rounded-3xl border border-input bg-card p-4 text-card-foreground placeholder:text-muted-foreground web:outline-none',
  {
    variants: {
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
      error: false,
      disabled: false,
    },
  }
);
