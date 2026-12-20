import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Backdrop } from '@/components/ui/backdrop';
import { Text } from '@/components/ui/text';

import { LockNotification } from '../components/lock-notification';
import { TEMPLATE_AGENT } from '../constants/template-data';

export function LockScreen({ body, onPress }: { body: string; onPress: () => void }) {
  const insets = useSafeAreaInsets();

  return (
    <Backdrop glow="bottom" className="flex-1 rounded-none border-0">
      <View className="flex-1" style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View className="w-full items-center pt-8">
          <Text variant="xl-medium">Saturday, November 28</Text>
          <Text variant="8xl-semibold">9:41</Text>
        </View>
        <View className="w-full flex-1 justify-end px-2 pb-24">
          <LockNotification title={TEMPLATE_AGENT.name} time="now" body={body} onPress={onPress} />
        </View>
      </View>
    </Backdrop>
  );
}
