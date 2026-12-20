import { View } from 'react-native';

import { Logo } from '@/components/ui/logo';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function LogoSizesExample() {
  return (
    <View className="items-center">
      <DocsSpecimen label="default, orb 24 px">
        <Logo />
      </DocsSpecimen>
      <DocsSpecimen label="sm, orb 17 px">
        <Logo size="sm" />
      </DocsSpecimen>
    </View>
  );
}
