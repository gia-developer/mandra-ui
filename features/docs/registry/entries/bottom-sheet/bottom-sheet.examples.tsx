import { View } from 'react-native';

import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetFooter,
  BottomSheetHeader,
  BottomSheetTitle,
  BottomSheetTrigger,
} from '@/components/organisms/bottom-sheet';
import { Button } from '@/components/ui/button';
import { CardPlaceholder } from '@/components/ui/card';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function BottomSheetExample() {
  return (
    <View className="w-full max-w-xs">
      <DocsSpecimen label="Press to open" fill>
        <BottomSheet>
          <BottomSheetTrigger asChild>
            <Button variant="outline">Open sheet</Button>
          </BottomSheetTrigger>
          <BottomSheetContent>
            <BottomSheetHeader>
              <BottomSheetTitle>Sheet title</BottomSheetTitle>
              <BottomSheetDescription>
                A short line that explains what this sheet is for.
              </BottomSheetDescription>
            </BottomSheetHeader>
            <BottomSheetBody>
              <CardPlaceholder>Content</CardPlaceholder>
            </BottomSheetBody>
            <BottomSheetFooter>
              <BottomSheetClose asChild>
                <Button size="lg" className="w-full">
                  Continue
                </Button>
              </BottomSheetClose>
              <BottomSheetClose asChild>
                <Button size="lg" variant="outline" className="w-full">
                  Cancel
                </Button>
              </BottomSheetClose>
            </BottomSheetFooter>
          </BottomSheetContent>
        </BottomSheet>
      </DocsSpecimen>
    </View>
  );
}
