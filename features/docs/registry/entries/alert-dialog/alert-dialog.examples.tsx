import { View } from 'react-native';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/organisms/alert-dialog';
import { Button } from '@/components/ui/button';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function AlertDialogVariantsExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="default, press to open" fill>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline">Freeze card</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Freeze this card?</AlertDialogTitle>
              <AlertDialogDescription>
                Payments with it will be declined until you unfreeze it.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogAction asChild>
                <Button className="w-full">Freeze card</Button>
              </AlertDialogAction>
              <AlertDialogCancel asChild>
                <Button variant="outline" className="w-full">
                  Cancel
                </Button>
              </AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DocsSpecimen>
      <DocsSpecimen label="destructive, press to open" fill>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">Revoke access</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Revoke agent access?</AlertDialogTitle>
              <AlertDialogDescription>
                The agent will stop paying for you right away.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel asChild>
                <Button className="w-full">Cancel</Button>
              </AlertDialogCancel>
              <AlertDialogAction asChild>
                <Button variant="destructive" className="w-full">
                  Revoke access
                </Button>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DocsSpecimen>
    </View>
  );
}
