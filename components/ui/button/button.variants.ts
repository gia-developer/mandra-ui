import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'shrink-0 flex-row items-center justify-center rounded-full web:outline-none web:transition-opacity',
  {
    variants: {
      variant: {
        default:
          'bg-primary active:opacity-90 web:focus-visible:ring-2 web:focus-visible:ring-ring web:focus-visible:ring-offset-2 web:focus-visible:ring-offset-ring-offset',
        secondary:
          'bg-secondary active:opacity-90 web:focus-visible:ring-2 web:focus-visible:ring-ring web:focus-visible:ring-offset-2 web:focus-visible:ring-offset-ring-offset',
        outline:
          'border border-input active:bg-accent web:focus-visible:ring-2 web:focus-visible:ring-ring-neutral',
        ghost: 'active:bg-accent web:focus-visible:ring-2 web:focus-visible:ring-ring-neutral',
        link: 'active:opacity-90 web:focus-visible:ring-2 web:focus-visible:ring-ring',
        destructive:
          'border border-destructive-border active:bg-destructive-muted web:focus-visible:ring-2 web:focus-visible:ring-ring-destructive',
        inverse:
          'bg-inverse active:opacity-90 web:focus-visible:ring-2 web:focus-visible:ring-ring web:focus-visible:ring-offset-2 web:focus-visible:ring-offset-ring-offset',
        glass:
          'border border-glass-border bg-glass active:opacity-90 web:shadow-[inset_0_1px_0_0_hsl(var(--glass-highlight))] web:backdrop-blur-xl web:focus-visible:ring-2 web:focus-visible:ring-ring-neutral',
      },
      size: {
        sm: 'h-11 gap-2 px-4',
        default: 'h-12 gap-2 px-5',
        lg: 'h-14 gap-2.5 px-6',
        'icon-sm': 'h-11 w-11',
        icon: 'h-12 w-12',
        'icon-lg': 'h-14 w-14',
      },
      disabled: {
        true: 'opacity-50 web:pointer-events-none',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      disabled: false,
    },
  }
);

export const buttonContentVariants = cva('', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
      outline: 'text-foreground',
      ghost: 'text-foreground',
      link: 'text-primary-text',
      destructive: 'text-destructive-text',
      inverse: 'text-inverse-foreground',
      glass: 'text-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});
