import type { Href } from 'expo-router';

export const templateScreenHref = (flow: string, screen: string): Href => ({
  pathname: '/templates/[flow]/[step]',
  params: { flow, step: screen },
});

export const templateScreenPath = (flow: string, screen: string) => `/templates/${flow}/${screen}`;
