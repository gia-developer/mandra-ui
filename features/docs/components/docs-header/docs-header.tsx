import { Link } from 'expo-router';
import { Menu } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { Logo } from '@/components/ui/logo';

import { DOCS_BRAND, DOCS_LABELS } from '../../constants/docs-content';
import { DOCS_HOME_ROUTE } from '../../constants/docs-routes';
import { DocsSearch } from '../docs-search';
import { DocsSectionTabs } from '../docs-section-tabs';
import { IconButton } from '../icon-button';
import { ThemeToggle } from '../theme-toggle';
import type { DocsHeaderProps } from './docs-header.types';

export function DocsHeader({ onOpenMenu }: DocsHeaderProps) {
  return (
    <View
      role="banner"
      className="h-14 flex-row items-center justify-between gap-4 border-b border-border bg-background px-2 md:px-6">
      <View className="h-full flex-row items-center gap-1 md:gap-4">
        <IconButton
          icon={Menu}
          label={DOCS_LABELS.openMenu}
          onPress={onOpenMenu}
          className="md:hidden"
        />
        <Link href={DOCS_HOME_ROUTE} asChild>
          <Pressable accessibilityRole="link" aria-label={DOCS_BRAND} className="px-2 py-2">
            <Logo size="sm" />
          </Pressable>
        </Link>
        <DocsSectionTabs />
      </View>
      <View className="flex-row items-center gap-1 md:gap-2">
        <DocsSearch />
        <ThemeToggle />
      </View>
    </View>
  );
}
