import { View } from 'react-native';

import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function SeparatorHorizontalExample() {
  return (
    <DocsSpecimen label="Horizontal" className="w-full max-w-xs">
      <View className="w-full gap-4">
        <Text variant="sm-medium">Account</Text>
        <Separator />
        <Text variant="sm-medium">Security</Text>
      </View>
    </DocsSpecimen>
  );
}

export function SeparatorVerticalExample() {
  return (
    <DocsSpecimen label="Vertical">
      <View className="h-12 flex-row items-center gap-4">
        <Text variant="sm-medium">Send</Text>
        <Separator orientation="vertical" />
        <Text variant="sm-medium">Request</Text>
        <Separator orientation="vertical" />
        <Text variant="sm-medium">Top up</Text>
      </View>
    </DocsSpecimen>
  );
}
