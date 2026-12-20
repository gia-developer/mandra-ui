import { cva } from 'class-variance-authority';

export const avatarVariants = cva(
  'shrink-0 items-center justify-center overflow-hidden rounded-full',
  {
    variants: {
      size: {
        sm: 'h-8 w-8',
        default: 'h-10 w-10',
        lg: 'h-14 w-14',
      },
      surface: {
        true: 'bg-muted',
        false: '',
      },
    },
    defaultVariants: {
      size: 'default',
      surface: true,
    },
  }
);
