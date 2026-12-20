import { cva } from 'class-variance-authority';

export const tabsListClassName = 'h-11 w-full flex-row gap-1 rounded-full bg-muted p-1';

export const tabsScrollableListClassName = 'w-auto min-w-full';

export const tabsTriggerVariants = cva(
  'h-9 flex-row items-center justify-center gap-2 rounded-full px-3 web:outline-none web:focus-visible:ring-2 web:focus-visible:ring-ring-neutral',
  {
    variants: {
      selected: {
        true: 'bg-background',
        false: '',
      },
      scrollable: {
        true: 'shrink-0 grow basis-auto',
        false: 'flex-1',
      },
    },
    defaultVariants: {
      selected: false,
      scrollable: false,
    },
  }
);
