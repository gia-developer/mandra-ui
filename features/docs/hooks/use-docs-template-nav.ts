import { useRouter } from 'expo-router';
import { useMemo, useRef } from 'react';
import type { ScrollView } from 'react-native';

import {
  resolveScreen,
  TEMPLATE_DEVICE_WIDTH,
  type TemplateFlowDef,
  type TemplateNav,
} from '@/features/templates';

import { templateHref } from '../utils/routes';

export const TEMPLATE_FRAME_GAP = 32;

export function useDocsTemplateNav(flow: TemplateFlowDef | undefined) {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);

  const nav = useMemo<TemplateNav>(() => {
    const scrollTo = (screen?: string) => {
      if (!flow) return;
      const target = resolveScreen(flow.slug, screen);
      const index = flow.screens.findIndex((item) => item === target);
      if (index < 0) return;
      scrollRef.current?.scrollTo({
        x: index * (TEMPLATE_DEVICE_WIDTH + TEMPLATE_FRAME_GAP),
        animated: true,
      });
    };
    return {
      go: scrollTo,
      goTo: (nextFlow, screen) => {
        if (flow && nextFlow === flow.slug) {
          scrollTo(screen);
          return;
        }
        if (resolveScreen(nextFlow, screen)) {
          router.push(templateHref(nextFlow));
        }
      },
      back: () => {},
    };
  }, [flow, router]);

  return { nav, scrollRef };
}
