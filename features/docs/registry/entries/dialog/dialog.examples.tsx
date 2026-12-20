import { View } from 'react-native';

import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/organisms/dialog';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function DialogExample() {
  return (
    <View className="w-full max-w-xs">
      <DocsSpecimen label="Press to open" fill>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Edit nickname</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit nickname</DialogTitle>
              <DialogDescription>Shown on your cards and payments.</DialogDescription>
            </DialogHeader>
            <DialogBody>
              <Field label="Nickname" placeholder="Everyday" />
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button className="w-full">Save changes</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button variant="outline" className="w-full">
                  Cancel
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DocsSpecimen>
    </View>
  );
}
