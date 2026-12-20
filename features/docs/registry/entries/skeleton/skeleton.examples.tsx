import { View } from 'react-native';

import { Skeleton } from '@/components/ui/skeleton';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function SkeletonShapesExample() {
  return (
    <View className="flex-row flex-wrap items-end justify-center gap-6">
      <DocsSpecimen label="circle">
        <Skeleton shape="circle" />
      </DocsSpecimen>
      <DocsSpecimen label="line">
        <Skeleton shape="line" />
      </DocsSpecimen>
      <DocsSpecimen label="block">
        <Skeleton shape="block" />
      </DocsSpecimen>
    </View>
  );
}
