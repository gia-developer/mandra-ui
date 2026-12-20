import { cva } from 'class-variance-authority';

export const selectTriggerVariants = cva(
  'h-12 w-full flex-row items-center gap-2 rounded-2xl border bg-card px-4 web:outline-none',
  {
    variants: {
      open: {
        true: 'border-ring',
        false: 'border-input',
      },
      error: {
        true: '',
        false: '',
      },
      disabled: {
        true: 'opacity-50',
        false: '',
      },
    },
    compoundVariants: [{ open: false, error: true, className: 'border-destructive-border' }],
    defaultVariants: {
      open: false,
      error: false,
      disabled: false,
    },
  }
);

export const selectContentClassName =
  'flex flex-col overflow-hidden rounded-2xl border border-border bg-popover p-1';

export const selectItemClassName =
  'flex h-11 w-full flex-row items-center justify-between gap-2 rounded-xl px-3 active:bg-pressed web:outline-none web:focus:bg-accent';

export const selectItemIndicatorClassName = 'flex items-center justify-center';
