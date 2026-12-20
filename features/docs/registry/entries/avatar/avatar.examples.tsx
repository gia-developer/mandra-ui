import { CreditCard } from 'lucide-react-native';
import { View } from 'react-native';

import { Avatar } from '@/components/ui/avatar';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function AvatarTypesExample() {
  return (
    <View className="flex-row flex-wrap items-end justify-center gap-6">
      <DocsSpecimen label="initials">
        <Avatar type="initials" initials="MB" />
      </DocsSpecimen>
      <DocsSpecimen label="icon">
        <Avatar type="icon" icon={CreditCard} />
      </DocsSpecimen>
      <DocsSpecimen label="image, no photo">
        <Avatar type="image" accessibilityLabel="Profile photo" />
      </DocsSpecimen>
      <DocsSpecimen label="orb">
        <Avatar type="orb" />
      </DocsSpecimen>
    </View>
  );
}

export function AvatarSizesExample() {
  return (
    <View className="flex-row flex-wrap items-end justify-center gap-6">
      <DocsSpecimen label="sm 32 px">
        <Avatar type="initials" initials="MB" size="sm" />
      </DocsSpecimen>
      <DocsSpecimen label="default 40 px">
        <Avatar type="initials" initials="MB" size="default" />
      </DocsSpecimen>
      <DocsSpecimen label="lg 56 px">
        <Avatar type="initials" initials="MB" size="lg" />
      </DocsSpecimen>
    </View>
  );
}
