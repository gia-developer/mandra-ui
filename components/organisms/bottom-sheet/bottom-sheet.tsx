import { View } from 'react-native';

import { cn } from '@/lib/utils';

import { DialogSurface } from '../dialog/dialog-surface';
import type { BottomSheetContentProps } from './bottom-sheet.types';
import { bottomSheetContentClassName, bottomSheetOverlayClassName } from './bottom-sheet.variants';

export {
  Dialog as BottomSheet,
  DialogBody as BottomSheetBody,
  DialogClose as BottomSheetClose,
  DialogDescription as BottomSheetDescription,
  DialogFooter as BottomSheetFooter,
  DialogHeader as BottomSheetHeader,
  DialogTitle as BottomSheetTitle,
  DialogTrigger as BottomSheetTrigger,
} from '../dialog/dialog';

export function BottomSheetContent({ children, className }: BottomSheetContentProps) {
  return (
    <DialogSurface
      overlayClassName={bottomSheetOverlayClassName}
      contentClassName={cn(bottomSheetContentClassName, className)}>
      <View className="w-full items-center" aria-hidden>
        <View className="h-1 w-9 rounded-full bg-input" />
      </View>
      {children}
    </DialogSurface>
  );
}
