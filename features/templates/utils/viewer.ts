import { TEMPLATE_DEVICE_HEIGHT, TEMPLATE_VIEWER_CHROME } from '../constants/template-layout';

export const fitFrameScale = (windowHeight: number) =>
  Math.min(1, Math.max(0.5, (windowHeight - TEMPLATE_VIEWER_CHROME) / TEMPLATE_DEVICE_HEIGHT));

export const templateDocsHref = (flow: string) => ({
  pathname: '/docs/templates/[flow]' as const,
  params: { flow },
});
