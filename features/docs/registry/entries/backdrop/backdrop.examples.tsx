import { View } from 'react-native';

import { Backdrop } from '@/components/ui/backdrop';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function BackdropScreenExample() {
  return (
    <View className="flex-row flex-wrap justify-center gap-4">
      <DocsSpecimen label="Glow bottom">
        <Backdrop glow="bottom" className="h-72 w-60" />
      </DocsSpecimen>
      <DocsSpecimen label="Glow top">
        <Backdrop glow="top" className="h-72 w-60" />
      </DocsSpecimen>
    </View>
  );
}

export function BackdropPostExample() {
  return (
    <DocsSpecimen label="Post, glow bottom">
      <Backdrop format="post" className="h-60 w-60" />
    </DocsSpecimen>
  );
}
