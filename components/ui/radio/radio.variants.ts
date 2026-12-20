import { cva } from 'class-variance-authority';

export const radioVariants = cva(
  'h-6 w-6 shrink-0 items-center justify-center rounded-full border bg-background web:outline-none web:focus-visible:ring-2 web:focus-visible:ring-offset-2 web:focus-visible:ring-offset-ring-offset',
  {
    variants: {
      checked: {
        true: 'border-primary-border web:focus-visible:ring-ring',
        false: 'border-input web:focus-visible:ring-ring-neutral',
      },
      disabled: {
        true: 'opacity-50',
        false: '',
      },
    },
    defaultVariants: {
      checked: false,
      disabled: false,
    },
  }
);

export const radioDotClassName = 'h-3 w-3 rounded-full bg-primary-solid';
