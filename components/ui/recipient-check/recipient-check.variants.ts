import { cva } from 'class-variance-authority';

export const recipientResultVariants = cva('w-full flex-row items-start gap-2 px-4 py-3', {
  variants: {
    result: {
      checking: 'bg-muted',
      match: 'bg-success-muted',
      'close-match': 'bg-warning-muted',
      'no-match': 'bg-destructive-muted',
      unavailable: 'bg-muted',
    },
  },
  defaultVariants: {
    result: 'checking',
  },
});

export const recipientResultTextVariants = cva('', {
  variants: {
    result: {
      checking: 'text-muted-foreground',
      match: 'text-success-text',
      'close-match': 'text-warning-text',
      'no-match': 'text-destructive-text',
      unavailable: 'text-muted-foreground',
    },
  },
  defaultVariants: {
    result: 'checking',
  },
});
