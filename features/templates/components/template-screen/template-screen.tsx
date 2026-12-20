import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cn } from '@/lib/utils';

import type { TemplateScreenProps } from '../../types/templates.types';

export function TemplateScreen({
  banner,
  toast,
  header,
  topBar,
  children,
  footer,
  tabBar,
  overlay,
  background,
  bodyClassName,
}: TemplateScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 overflow-hidden bg-background" style={{ paddingTop: insets.top }}>
      {background}
      {banner}
      {topBar}
      {header}
      <ScrollView
        className="flex-1"
        contentContainerClassName={cn('w-full', bodyClassName)}
        keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      {footer ? (
        <View className="w-full gap-3 px-4 pt-3" style={{ paddingBottom: insets.bottom + 8 }}>
          {footer}
        </View>
      ) : null}
      {tabBar ? (
        <View
          className="absolute bottom-0 left-0 right-0 px-4"
          style={{ paddingBottom: insets.bottom + 4 }}>
          {tabBar}
        </View>
      ) : null}
      {toast ? (
        <View className="absolute left-4 right-4" style={{ top: insets.top + 10 }}>
          {toast}
        </View>
      ) : null}
      {overlay}
    </View>
  );
}
