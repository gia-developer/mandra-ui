import { cva } from 'class-variance-authority';

export const permissionExpiryVariants = cva('w-full flex-row items-start gap-3 rounded-2xl p-4', {
  variants: {
    state: {
      active: 'bg-agent-muted',
      'expiring-soon': 'bg-warning-muted',
      expired: 'bg-destructive-muted',
    },
  },
  defaultVariants: {
    state: 'active',
  },
});

export const permissionExpiryAccentVariants = cva('', {
  variants: {
    state: {
      active: 'text-agent-text',
      'expiring-soon': 'text-warning-text',
      expired: 'text-destructive-text',
    },
  },
  defaultVariants: {
    state: 'active',
  },
});
