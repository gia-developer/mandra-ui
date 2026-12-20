import { cva } from 'class-variance-authority';

export const otpSlotVariants = cva(
  'h-14 flex-1 items-center justify-center rounded-xl border bg-card',
  {
    variants: {
      state: {
        empty: 'border-input',
        active: 'border-ring',
        filled: 'border-input',
        error: 'border-destructive-border',
      },
    },
    defaultVariants: {
      state: 'empty',
    },
  }
);

export const otpCaretClassName = 'h-6 w-0.5 rounded-full bg-primary';
