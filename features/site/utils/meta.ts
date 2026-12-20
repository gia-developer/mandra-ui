import {
  SITE_DESCRIPTION_LIMIT,
  SITE_NAME,
  SITE_TITLE_SEPARATOR,
  SITE_URL,
} from '../constants/site';

export const pageTitle = (title?: string) =>
  title ? `${title}${SITE_TITLE_SEPARATOR}${SITE_NAME}` : SITE_NAME;

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

export const metaDescription = (text: string) => {
  if (text.length <= SITE_DESCRIPTION_LIMIT) return text;
  const cut = text.slice(0, SITE_DESCRIPTION_LIMIT - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};
