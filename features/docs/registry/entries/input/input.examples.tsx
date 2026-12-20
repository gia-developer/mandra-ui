import { Eye, Search } from 'lucide-react-native';
import { View } from 'react-native';

import { Input } from '@/components/ui/input';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function InputDefaultExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="default 48 px" fill>
        <Input placeholder="Email" />
      </DocsSpecimen>
      <DocsSpecimen label="lg 56 px" fill>
        <Input size="lg" placeholder="Large" />
      </DocsSpecimen>
      <DocsSpecimen label="Filled" fill>
        <Input defaultValue="marta@email.com" />
      </DocsSpecimen>
    </View>
  );
}

export function InputWithIconsExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="Leading icon" fill>
        <Input leadingIcon={Search} placeholder="Search payments" />
      </DocsSpecimen>
      <DocsSpecimen label="Trailing icon" fill>
        <Input trailingIcon={Eye} placeholder="Password" secureTextEntry />
      </DocsSpecimen>
    </View>
  );
}

export function InputStatesExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="Error" fill>
        <Input error defaultValue="wrong@email" />
      </DocsSpecimen>
      <DocsSpecimen label="Disabled" fill>
        <Input disabled placeholder="Disabled" />
      </DocsSpecimen>
    </View>
  );
}
