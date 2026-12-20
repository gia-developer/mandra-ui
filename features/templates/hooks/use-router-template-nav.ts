import { useRouter } from 'expo-router';
import { useMemo } from 'react';

import { findFlow, resolveScreen } from '../registry/template-registry';
import type { TemplateNav } from '../types/templates.types';
import { templateScreenHref } from '../utils/routes';

export function useRouterTemplateNav(flow: string, screen: string): TemplateNav {
  const router = useRouter();

  return useMemo(() => {
    const goTo = (nextFlow: string, nextScreen?: string) => {
      const target = resolveScreen(nextFlow, nextScreen);
      if (target) {
        router.push(templateScreenHref(nextFlow, target.slug));
      }
    };
    const back = () => {
      if (router.canGoBack()) {
        router.back();
        return;
      }
      const screens = findFlow(flow)?.screens ?? [];
      const index = screens.findIndex((item) => item.slug === screen);
      const previous = screens[index - 1];
      if (previous) {
        router.replace(templateScreenHref(flow, previous.slug));
      }
    };
    return { go: (nextScreen) => goTo(flow, nextScreen), goTo, back };
  }, [router, flow, screen]);
}
