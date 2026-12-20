import * as AlertDialogPrimitive from '@rn-primitives/alert-dialog';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { useThemeColors } from '@/hooks/use-theme-colors';
import { cn } from '@/lib/utils';

import { useDialogPortal } from '../dialog/dialog-portal.context';
import { DIALOG_DESCRIPTION_VARIANT, DIALOG_TITLE_VARIANT } from '../dialog/dialog.constants';
import { dialogContentClassName, dialogOverlayClassName } from '../dialog/dialog.variants';
import {
  InlineDialogClose,
  InlineDialogContent,
  InlineDialogRoot,
  InlineDialogText,
  InlineDialogTrigger,
} from '../dialog/inline-dialog';
import type { DialogRootProps, DialogSlotProps } from '../dialog/inline-dialog.types';
import type { AlertDialogSectionProps, AlertDialogTextProps } from './alert-dialog.types';

export function AlertDialog(props: DialogRootProps) {
  const { inline } = useDialogPortal();
  return inline ? <InlineDialogRoot {...props} /> : <AlertDialogPrimitive.Root {...props} />;
}

export function AlertDialogTrigger(props: DialogSlotProps) {
  const { inline } = useDialogPortal();
  return inline ? <InlineDialogTrigger {...props} /> : <AlertDialogPrimitive.Trigger {...props} />;
}

export function AlertDialogAction(props: DialogSlotProps) {
  const { inline } = useDialogPortal();
  return inline ? <InlineDialogClose {...props} /> : <AlertDialogPrimitive.Action {...props} />;
}

export function AlertDialogCancel(props: DialogSlotProps) {
  const { inline } = useDialogPortal();
  return inline ? <InlineDialogClose {...props} /> : <AlertDialogPrimitive.Cancel {...props} />;
}

export function AlertDialogContent({ children, className }: AlertDialogSectionProps) {
  const colors = useThemeColors();
  const { inline, hostName } = useDialogPortal();
  const contentClassName = cn(dialogContentClassName, 'gap-6', className);

  if (inline && hostName) {
    return (
      <InlineDialogContent
        role="alertdialog"
        dismissible={false}
        hostName={hostName}
        className={contentClassName}>
        {children}
      </InlineDialogContent>
    );
  }

  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Overlay
        style={StyleSheet.absoluteFill}
        className={dialogOverlayClassName}>
        <AlertDialogPrimitive.Content
          className={contentClassName}
          style={{ boxShadow: `0px 25px 50px -12px ${colors.shadow}` }}>
          {children}
        </AlertDialogPrimitive.Content>
      </AlertDialogPrimitive.Overlay>
    </AlertDialogPrimitive.Portal>
  );
}

export function AlertDialogHeader({ children, className }: AlertDialogSectionProps) {
  return <View className={cn('w-full gap-2', className)}>{children}</View>;
}

export function AlertDialogTitle({ children, className }: AlertDialogTextProps) {
  const { inline } = useDialogPortal();

  if (inline) {
    return (
      <InlineDialogText kind="title" className={className}>
        {children}
      </InlineDialogText>
    );
  }

  return (
    <AlertDialogPrimitive.Title asChild>
      <Text variant={DIALOG_TITLE_VARIANT} className={cn('text-popover-foreground', className)}>
        {children}
      </Text>
    </AlertDialogPrimitive.Title>
  );
}

export function AlertDialogDescription({ children, className }: AlertDialogTextProps) {
  const { inline } = useDialogPortal();

  if (inline) {
    return (
      <InlineDialogText kind="description" className={className}>
        {children}
      </InlineDialogText>
    );
  }

  return (
    <AlertDialogPrimitive.Description asChild>
      <Text variant={DIALOG_DESCRIPTION_VARIANT} tone="muted" className={className}>
        {children}
      </Text>
    </AlertDialogPrimitive.Description>
  );
}

export function AlertDialogFooter({ children, className }: AlertDialogSectionProps) {
  return <View className={cn('w-full gap-3', className)}>{children}</View>;
}
