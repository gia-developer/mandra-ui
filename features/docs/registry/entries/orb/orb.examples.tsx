import { View } from 'react-native';

import { Orb } from '@/components/ui/orb';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function OrbSizesExample() {
  return (
    <View className="flex-row flex-wrap items-end justify-center gap-10 p-4">
      <DocsSpecimen label="sm 48 px">
        <Orb size="sm" />
      </DocsSpecimen>
      <DocsSpecimen label="md 96 px">
        <Orb size="md" />
      </DocsSpecimen>
      <DocsSpecimen label="lg 192 px">
        <Orb size="lg" />
      </DocsSpecimen>
    </View>
  );
}
