import { cva } from 'class-variance-authority';

export const checkboxVariants = cva(
  'h-6 w-6 shrink-0 items-center justify-center rounded-md border web:outline-none web:focus-visible:ring-2 web:focus-visible:ring-offset-2 web:focus-visible:ring-offset-ring-offset',
  {
    variants: {
      checked: {
        true: 'border-primary-solid bg-primary-solid web:focus-visible:ring-ring',
        false: 'border-input bg-background web:focus-visible:ring-ring-neutral',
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
    compoundVariants: [{ checked: false, error: true, className: 'border-destructive-border' }],
    defaultVariants: {
      checked: false,
      error: false,
      disabled: false,
    },
  }
);
