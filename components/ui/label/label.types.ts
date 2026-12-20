import type * as LabelPrimitive from '@rn-primitives/label';

export type LabelProps = Omit<LabelPrimitive.TextProps, 'children'> &
  Pick<LabelPrimitive.RootProps, 'onPress' | 'onLongPress' | 'onPressIn' | 'onPressOut'> & {
    children: string;
    required?: boolean;
    disabled?: boolean;
    className?: string;
    textClassName?: string;
  };
