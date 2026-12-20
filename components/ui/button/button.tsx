import { LoaderCircle } from 'lucide-react-native';
import { Pressable } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { BUTTON_ICON_SIZE, buttonLabelVariant } from './button.constants';
import type { ButtonIconOnlyProps, ButtonProps, ButtonRootProps } from './button.types';
import { buttonContentVariants, buttonVariants } from './button.variants';

const isIconOnly = (props: ButtonProps): props is ButtonIconOnlyProps => 'icon' in props;

function ButtonRoot({
  variant,
  size,
  disabled,
  loading,
  className,
  children,
  ...props
}: ButtonRootProps) {
  const inactive = disabled || loading;

  return (
    <Pressable
      role="button"
      aria-disabled={inactive}
      aria-busy={loading}
      disabled={inactive}
      className={cn(buttonVariants({ variant, size, disabled }), className)}
      {...props}>
      {children}
    </Pressable>
  );
}

export function Button(props: ButtonProps) {
  if (isIconOnly(props)) {
    const { icon, size, variant = 'default', disabled = false, loading = false, ...rest } = props;
    return (
      <ButtonRoot variant={variant} size={size} disabled={disabled} loading={loading} {...rest}>
        <Icon
          as={loading ? LoaderCircle : icon}
          size={BUTTON_ICON_SIZE[size]}
          className={buttonContentVariants({ variant })}
          spinning={loading}
        />
      </ButtonRoot>
    );
  }

  const {
    children,
    size = 'default',
    variant = 'default',
    disabled = false,
    loading = false,
    leadingIcon,
    trailingIcon,
    ...rest
  } = props;
  const contentClassName = buttonContentVariants({ variant });
  const iconSize = BUTTON_ICON_SIZE[size];
  const leading = loading ? LoaderCircle : leadingIcon;

  return (
    <ButtonRoot variant={variant} size={size} disabled={disabled} loading={loading} {...rest}>
      {leading ? (
        <Icon as={leading} size={iconSize} className={contentClassName} spinning={loading} />
      ) : null}
      <Text variant={buttonLabelVariant(variant, size)} className={contentClassName}>
        {children}
      </Text>
      {trailingIcon ? (
        <Icon as={trailingIcon} size={iconSize} className={contentClassName} />
      ) : null}
    </ButtonRoot>
  );
}
