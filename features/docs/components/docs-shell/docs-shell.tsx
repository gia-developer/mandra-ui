import { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useMobileMenu } from '../../hooks/use-mobile-menu';
import type { TocItem } from '../../types/docs.types';
import { DocsHeader } from '../docs-header';
import { DocsMobileMenu } from '../docs-mobile-menu';
import { DocsSidebar } from '../docs-sidebar';
import { DocsToc, DocsTocContext } from '../docs-toc';
import type { DocsShellProps } from './docs-shell.types';

export function DocsShell({ children }: DocsShellProps) {
  const menu = useMobileMenu();
  const [tocItems, setTocItems] = useState<TocItem[]>([]);
  const toc = useMemo(() => ({ items: tocItems, setItems: setTocItems }), [tocItems]);

  return (
    <DocsTocContext.Provider value={toc}>
      <SafeAreaView edges={['top']} className="flex-1 bg-background">
        <DocsHeader onOpenMenu={menu.open} />
        <View className="flex-1 flex-row">
          <DocsSidebar />
          <ScrollView className="flex-1" contentContainerClassName="flex-grow flex-row">
            <View className="flex-1 px-4 py-8 md:px-8 lg:px-12 lg:py-12">
              <View role="main" className="w-full max-w-3xl self-center">
                {children}
              </View>
            </View>
            <DocsToc />
          </ScrollView>
        </View>
        <DocsMobileMenu isOpen={menu.isOpen} onClose={menu.close} />
      </SafeAreaView>
    </DocsTocContext.Provider>
  );
}
