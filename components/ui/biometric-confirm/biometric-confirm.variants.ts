import { cva } from 'class-variance-authority';

export const biometricIndicatorVariants = cva(
  'h-24 w-24 items-center justify-center rounded-full',
  {
    variants: {
      state: {
        idle: 'bg-muted',
        scanning: 'border-2 border-ring bg-muted',
        success: 'bg-success-muted',
        failed: 'bg-destructive-muted',
      },
    },
    defaultVariants: {
      state: 'idle',
    },
  }
);
