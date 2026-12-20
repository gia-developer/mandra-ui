import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/organisms/alert-dialog';
import { Button } from '@/components/ui/button';

import { useTemplateNav } from '../../context/template-nav.context';
import type { TemplateAlertDialogProps } from '../../types/templates.types';

const DIALOG_WIDTH = 'w-[358px] max-w-full';

export function TemplateAlertDialog({
  title,
  description,
  primary,
  secondary,
}: TemplateAlertDialogProps) {
  const nav = useTemplateNav();

  return (
    <AlertDialog defaultOpen onOpenChange={(open) => (open ? null : nav.back())}>
      <AlertDialogContent className={DIALOG_WIDTH}>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button className="w-full" onPress={primary.onPress}>
              {primary.label}
            </Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button
              variant={secondary.variant ?? 'outline'}
              className="w-full"
              onPress={secondary.onPress}>
              {secondary.label}
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
