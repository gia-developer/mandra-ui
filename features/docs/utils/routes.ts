import type { Href } from 'expo-router';

import { DOCS_COMPONENTS_ROUTE, DOCS_TEMPLATES_ROUTE } from '../constants/docs-routes';

export const componentPath = (slug: string) => `${DOCS_COMPONENTS_ROUTE}/${slug}`;

export const componentHref = (slug: string): Href => ({
  pathname: '/docs/components/[slug]',
  params: { slug },
});

export const templatePath = (flow: string) => `${DOCS_TEMPLATES_ROUTE}/${flow}`;

export const templateHref = (flow: string): Href => ({
  pathname: '/docs/templates/[flow]',
  params: { flow },
});
