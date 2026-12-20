import * as DialogPrimitive from '@rn-primitives/dialog';
import { X } from 'lucide-react-native';
import { View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { useDialogPortal } from './dialog-portal.context';
import { DialogSurface } from './dialog-surface';
import {
  DIALOG_CLOSE_LABEL,
  DIALOG_DESCRIPTION_VARIANT,
  DIALOG_TITLE_VARIANT,
} from './dialog.constants';
import type { DialogHeaderProps, DialogSectionProps, DialogTextProps } from './dialog.types';
import { dialogContentClassName, dialogOverlayClassName } from './dialog.variants';
import {
  InlineDialogClose,
  InlineDialogRoot,
  InlineDialogText,
  InlineDialogTrigger,
} from './inline-dialog';
import type { DialogRootProps, DialogSlotProps } from './inline-dialog.types';

export function Dialog(props: DialogRootProps) {
  const { inline } = useDialogPortal();
  return inline ? <InlineDialogRoot {...props} /> : <DialogPrimitive.Root {...props} />;
}

export function DialogTrigger(props: DialogSlotProps) {
  const { inline } = useDialogPortal();
  return inline ? <InlineDialogTrigger {...props} /> : <DialogPrimitive.Trigger {...props} />;
}

export function DialogClose(props: DialogSlotProps) {
  const { inline } = useDialogPortal();
  return inline ? <InlineDialogClose {...props} /> : <DialogPrimitive.Close {...props} />;
}

export function DialogContent({ children, className }: DialogSectionProps) {
  return (
    <DialogSurface
      overlayClassName={dialogOverlayClassName}
      contentClassName={cn(dialogContentClassName, className)}>
      {children}
    </DialogSurface>
  );
}

export function DialogHeader({
  children,
  showClose = true,
  closeLabel = DIALOG_CLOSE_LABEL,
  className,
}: DialogHeaderProps) {
  return (
    <View className={cn('w-full flex-row items-start gap-2', className)}>
      <View className="flex-1 gap-1.5">{children}</View>
      {showClose ? (
        <DialogClose asChild>
          <Button variant="ghost" size="icon-sm" icon={X} accessibilityLabel={closeLabel} />
        </DialogClose>
      ) : null}
    </View>
  );
}

export function DialogTitle({ children, className }: DialogTextProps) {
  const { inline } = useDialogPortal();

  if (inline) {
    return (
      <InlineDialogText kind="title" className={className}>
        {children}
      </InlineDialogText>
    );
  }

  return (
    <DialogPrimitive.Title asChild>
      <Text variant={DIALOG_TITLE_VARIANT} className={cn('text-popover-foreground', className)}>
        {children}
      </Text>
    </DialogPrimitive.Title>
  );
}

export function DialogDescription({ children, className }: DialogTextProps) {
  const { inline } = useDialogPortal();

  if (inline) {
    return (
      <InlineDialogText kind="description" className={className}>
        {children}
      </InlineDialogText>
    );
  }

  return (
    <DialogPrimitive.Description asChild>
      <Text variant={DIALOG_DESCRIPTION_VARIANT} tone="muted" className={className}>
        {children}
      </Text>
    </DialogPrimitive.Description>
  );
}

export function DialogBody({ children, className }: DialogSectionProps) {
  return <View className={cn('w-full gap-4', className)}>{children}</View>;
}

export function DialogFooter({ children, className }: DialogSectionProps) {
  return <View className={cn('w-full gap-3', className)}>{children}</View>;
}
