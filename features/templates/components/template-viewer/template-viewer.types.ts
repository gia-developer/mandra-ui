import type { ReactNode } from 'react';

import type { TemplateFlowDef } from '../../types/templates.types';

export type TemplateViewerProps = {
  flow: TemplateFlowDef;
  screen: string;
  children: ReactNode;
};
