import { Bell, Search } from 'lucide-react-native';
import { View } from 'react-native';

import { TopBar } from '@/components/organisms/top-bar';

import { DocsSpecimen } from '../../../components/docs-specimen';

const noop = () => {};

export function TopBarVariantsExample() {
  return (
    <View className="w-full max-w-sm gap-6">
      <DocsSpecimen label="home" fill>
        <TopBar
          variant="home"
          greeting="Good morning"
          name="Gianna"
          initials="GR"
          action={{ icon: Bell, accessibilityLabel: 'Notifications', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="page" fill>
        <TopBar
          variant="page"
          title="Activity"
          onBack={noop}
          action={{ icon: Search, accessibilityLabel: 'Search', onPress: noop }}
        />
      </DocsSpecimen>
      <DocsSpecimen label="modal" fill>
        <TopBar variant="modal" title="Send money" onClose={noop} />
      </DocsSpecimen>
    </View>
  );
}
