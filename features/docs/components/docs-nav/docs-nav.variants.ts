import { cva } from 'class-variance-authority';

export const navItemVariants = cva(
  'min-h-11 flex-row items-center justify-between rounded-lg px-3 md:min-h-9',
  {
    variants: {
      active: {
        true: 'bg-accent',
        false: 'web:hover:bg-accent',
      },
      available: {
        true: 'active:bg-pressed',
        false: '',
      },
    },
    defaultVariants: {
      active: false,
      available: true,
    },
  }
);
