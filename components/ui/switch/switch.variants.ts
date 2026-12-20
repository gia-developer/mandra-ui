import { cva } from 'class-variance-authority';

export const switchTrackVariants = cva(
  'h-7 w-12 shrink-0 justify-center rounded-full p-0.5 web:outline-none web:focus-visible:ring-2 web:focus-visible:ring-offset-2 web:focus-visible:ring-offset-ring-offset',
  {
    variants: {
      checked: {
        true: 'bg-primary-solid web:focus-visible:ring-ring',
        false: 'bg-input web:focus-visible:ring-ring-neutral',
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

export const switchThumbVariants = cva('h-6 w-6 rounded-full', {
  variants: {
    checked: {
      true: 'bg-solid-foreground',
      false: 'bg-background',
    },
  },
  defaultVariants: {
    checked: false,
  },
});
