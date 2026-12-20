import { Link } from 'expo-router';
import { ArrowLeft, Moon, Sun } from 'lucide-react-native';
import { useWindowDimensions, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useThemeMode } from '@/hooks/use-theme-mode';

import { TEMPLATE_LABELS } from '../../constants/template-labels';
import { fitFrameScale, templateDocsHref } from '../../utils/viewer';
import { PhoneFrame } from '../phone-frame';
import type { TemplateViewerProps } from './template-viewer.types';

export function TemplateViewer({ flow, screen, children }: TemplateViewerProps) {
  const { height } = useWindowDimensions();
  const { mode, toggleMode } = useThemeMode();
  const index = flow.screens.findIndex((item) => item.slug === screen);
  const current = flow.screens[index];
  const isDark = mode === 'dark';

  return (
    <View className="flex-1 bg-muted">
      <View className="h-16 w-full flex-row items-center gap-4 border-b border-border bg-background px-6">
        <View className="flex-1 flex-row">
          <Link href={templateDocsHref(flow.slug)} asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              icon={ArrowLeft}
              accessibilityLabel={TEMPLATE_LABELS.allScreens}
            />
          </Link>
        </View>
        <View className="items-center">
          <Text variant="sm-medium">
            {current ? `${current.number} ${current.title}` : flow.title}
          </Text>
          <Text variant="xs-normal" tone="muted">
            {`${flow.title}, ${index + 1} ${TEMPLATE_LABELS.screenOf} ${flow.screens.length}`}
          </Text>
        </View>
        <View className="flex-1 flex-row justify-end">
          <Button
            variant="ghost"
            size="icon-sm"
            icon={isDark ? Sun : Moon}
            accessibilityLabel={
              isDark ? TEMPLATE_LABELS.switchToLight : TEMPLATE_LABELS.switchToDark
            }
            onPress={toggleMode}
          />
        </View>
      </View>
      <View className="flex-1 items-center justify-center p-6">
        <PhoneFrame portalName={`viewer-${flow.slug}-${screen}`} scale={fitFrameScale(height)}>
          {children}
        </PhoneFrame>
      </View>
    </View>
  );
}
