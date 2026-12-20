import { View } from 'react-native';

import { Button } from '@/components/ui/button';

import type { TopBarIconAction } from './top-bar.types';

export function TopBarSlot({ action }: { action?: TopBarIconAction }) {
  return (
    <View className="h-11 w-11 items-center justify-center">
      {action ? (
        <Button
          variant="ghost"
          size="icon-sm"
          icon={action.icon}
          accessibilityLabel={action.accessibilityLabel}
          onPress={action.onPress}
        />
      ) : null}
    </View>
  );
}
