import { Portal } from '@rn-primitives/portal';
import * as Slot from '@rn-primitives/slot';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import { useEscapeKey } from '@/hooks/use-escape-key';
import { useThemeColors } from '@/hooks/use-theme-colors';
import { cn } from '@/lib/utils';

import { DialogPortalContext, useDialogPortalTarget } from './dialog-portal.context';
import { InlineDialogContext, useInlineDialog } from './inline-dialog.context';
import type {
  DialogRootProps,
  DialogSlotProps,
  InlineDialogContentProps,
} from './inline-dialog.types';
import { DIALOG_DESCRIPTION_VARIANT, DIALOG_TITLE_VARIANT } from './dialog.constants';
import type { DialogTextProps } from './dialog.types';
import { dialogOverlayClassName } from './dialog.variants';

export function InlineDialogRoot({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
}: DialogRootProps) {
  const [current, setOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const [baseId] = useState(() => `inline-dialog-${Math.random().toString(36).slice(2)}`);
  const value = useMemo(
    () => ({
      open: current,
      setOpen,
      titleId: `${baseId}-title`,
      descriptionId: `${baseId}-description`,
    }),
    [current, setOpen, baseId]
  );

  return <InlineDialogContext.Provider value={value}>{children}</InlineDialogContext.Provider>;
}

function InlineDialogPressSlot({
  asChild,
  children,
  nextOpen,
}: DialogSlotProps & { nextOpen: (open: boolean) => boolean }) {
  const { open, setOpen } = useInlineDialog();
  const Component = asChild ? Slot.Pressable : Pressable;

  return <Component onPress={() => setOpen(nextOpen(open))}>{children}</Component>;
}

export function InlineDialogTrigger(props: DialogSlotProps) {
  return <InlineDialogPressSlot {...props} nextOpen={(open) => !open} />;
}

export function InlineDialogClose(props: DialogSlotProps) {
  return <InlineDialogPressSlot {...props} nextOpen={() => false} />;
}

export function InlineDialogContent({
  role,
  dismissible,
  hostName,
  className,
  overlayClassName = dialogOverlayClassName,
  children,
}: InlineDialogContentProps) {
  const colors = useThemeColors();
  const dialog = useInlineDialog();
  const portal = useDialogPortalTarget();
  const { open, setOpen, titleId, descriptionId } = dialog;
  const close = useCallback(() => setOpen(false), [setOpen]);
  useEscapeKey(open, close);

  if (!open) {
    return null;
  }

  return (
    <Portal name={`${hostName}-${titleId}`} hostName={hostName}>
      <DialogPortalContext.Provider value={portal}>
        <InlineDialogContext.Provider value={dialog}>
          <View className={overlayClassName}>
            <Pressable
              className="absolute inset-0"
              accessible={false}
              onPress={dismissible ? close : undefined}
            />
            <View
              role={role}
              aria-modal={false}
              aria-labelledby={titleId}
              aria-describedby={descriptionId}
              className={className}
              style={{ boxShadow: `0px 25px 50px -12px ${colors.shadow}` }}>
              {children}
            </View>
          </View>
        </InlineDialogContext.Provider>
      </DialogPortalContext.Provider>
    </Portal>
  );
}

export function InlineDialogText({
  kind,
  children,
  className,
}: DialogTextProps & { kind: 'title' | 'description' }) {
  const { titleId, descriptionId } = useInlineDialog();
  const isTitle = kind === 'title';

  return (
    <Text
      id={isTitle ? titleId : descriptionId}
      role={isTitle ? 'heading' : undefined}
      variant={isTitle ? DIALOG_TITLE_VARIANT : DIALOG_DESCRIPTION_VARIANT}
      tone={isTitle ? undefined : 'muted'}
      className={cn(isTitle && 'text-popover-foreground', className)}>
      {children}
    </Text>
  );
}
