import fs from 'node:fs';

import {
  ENTRIES_DIR,
  FLOWS_DIR,
  PUBLIC_DIR,
  ROBOTS_FILE,
  SITE_URL,
  SITEMAP_FILE,
  STATIC_PATHS,
} from './constants.mjs';
import { readSlugs } from './utils/read-slugs.mjs';
import { renderRobots, renderSitemap } from './utils/render.mjs';

const paths = [
  ...STATIC_PATHS,
  ...readSlugs(ENTRIES_DIR).map((slug) => `/docs/components/${slug}`),
  ...readSlugs(FLOWS_DIR).map((flow) => `/docs/templates/${flow}`),
];

fs.mkdirSync(PUBLIC_DIR, { recursive: true });
fs.writeFileSync(SITEMAP_FILE, renderSitemap(SITE_URL, paths));
fs.writeFileSync(ROBOTS_FILE, renderRobots(SITE_URL));

console.log(`sitemap.xml: ${paths.length} urls`);
