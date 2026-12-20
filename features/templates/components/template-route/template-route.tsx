import { useWindowDimensions } from 'react-native';

import { PageHead } from '@/features/site';
import { useIsHydrated } from '@/hooks/use-is-hydrated';

import { TEMPLATE_VIEWER_BREAKPOINT } from '../../constants/template-layout';
import { TemplateNavProvider } from '../../context/template-nav.context';
import { useRouterTemplateNav } from '../../hooks/use-router-template-nav';
import { findFlow, findScreen } from '../../registry/template-registry';
import { templateScreenPath } from '../../utils/routes';
import { TemplateViewer } from '../template-viewer';
import type { TemplateRouteProps } from './template-route.types';

export function TemplateRoute({ flow, screen }: TemplateRouteProps) {
  const nav = useRouterTemplateNav(flow, screen);
  const { width } = useWindowDimensions();
  const isHydrated = useIsHydrated();
  const flowDef = findFlow(flow);
  const found = findScreen(flow, screen);

  if (!flowDef || !found) {
    return null;
  }

  const { Component } = found;
  const content = (
    <TemplateNavProvider value={nav}>
      <PageHead
        title={`${found.number} ${found.title}, ${flowDef.title}`}
        description={flowDef.description}
        path={templateScreenPath(flow, screen)}
        noIndex
      />
      <Component />
    </TemplateNavProvider>
  );

  if (!isHydrated || width < TEMPLATE_VIEWER_BREAKPOINT) {
    return content;
  }

  return (
    <TemplateViewer flow={flowDef} screen={screen}>
      {content}
    </TemplateViewer>
  );
}
