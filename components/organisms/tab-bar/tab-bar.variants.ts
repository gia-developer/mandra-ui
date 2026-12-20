import { cva } from 'class-variance-authority';

export const tabBarClassName =
  'w-full flex-row gap-1 rounded-full border border-glass-border bg-glass p-2 web:backdrop-blur-2xl';

export const tabBarItemVariants = cva(
  'h-14 flex-1 items-center justify-center gap-0.5 rounded-full web:outline-none web:focus-visible:ring-2 web:focus-visible:ring-ring-neutral',
  {
    variants: {
      active: {
        true: 'border border-glass-border bg-glass',
        false: '',
      },
    },
    defaultVariants: {
      active: false,
    },
  }
);
