import { View } from 'react-native';

import { ScreenHeading } from '@/components/ui/screen-heading';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function ScreenHeadingDefaultExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="With description" fill>
        <ScreenHeading
          title="Enter your phone"
          description="We will send you a code to check it's you."
        />
      </DocsSpecimen>
      <DocsSpecimen label="Title only" fill>
        <ScreenHeading title="Choose a document" />
      </DocsSpecimen>
    </View>
  );
}
