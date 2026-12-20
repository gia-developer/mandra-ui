import { EDITION } from '@/constants/edition';

export const SITE_URL = 'https://mandraui.com';

export const SITE_PRO_URL = `${SITE_URL}/#pricing`;

const SITE_NAMES = {
  open: 'Mandra UI',
  pro: 'Mandra UI Pro',
} as const;

export const SITE_NAME = SITE_NAMES[EDITION];

export const SITE_TITLE_SEPARATOR = ' | ';

export const SITE_DESCRIPTION_LIMIT = 160;

export const SITE_OG_IMAGE = {
  path: '/og.png',
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}, a fintech UI kit for React Native`,
} as const;

export const SITE_X_CARD = 'summary_large_image';
