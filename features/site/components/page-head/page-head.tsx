import Head from 'expo-router/head';

import { SITE_NAME, SITE_OG_IMAGE, SITE_X_CARD } from '../../constants/site';
import type { PageHeadProps } from '../../types/site.types';
import { absoluteUrl, metaDescription, pageTitle } from '../../utils/meta';

export function PageHead({ title, description, path, noIndex = false }: PageHeadProps) {
  const fullTitle = pageTitle(title);
  const text = metaDescription(description);
  const url = absoluteUrl(path);
  const image = absoluteUrl(SITE_OG_IMAGE.path);

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={text} />
      <link rel="canonical" href={url} />
      {noIndex ? <meta name="robots" content="noindex" /> : null}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={text} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content={String(SITE_OG_IMAGE.width)} />
      <meta property="og:image:height" content={String(SITE_OG_IMAGE.height)} />
      <meta property="og:image:alt" content={SITE_OG_IMAGE.alt} />
      <meta name="twitter:card" content={SITE_X_CARD} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={text} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={SITE_OG_IMAGE.alt} />
    </Head>
  );
}
