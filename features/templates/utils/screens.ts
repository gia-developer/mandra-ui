import type { ComponentType } from 'react';

import { toSlug } from '@/lib/string';

import type { TemplateFlowDef, TemplateScreenDef } from '../types/templates.types';

export const defineScreen = (
  number: string,
  title: string,
  Component: ComponentType
): TemplateScreenDef => ({
  slug: `${number}-${toSlug(title)}`,
  number,
  title,
  Component,
});

export const defineFlow = (
  number: number,
  title: string,
  description: string,
  screens: TemplateScreenDef[]
): TemplateFlowDef => ({
  slug: toSlug(title),
  number,
  title,
  description,
  screens,
});
