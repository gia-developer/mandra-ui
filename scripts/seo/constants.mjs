import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export const SITE_URL = 'https://mandraui.com';

export const ENTRIES_DIR = path.join(ROOT, 'features/docs/registry/entries');

export const FLOWS_DIR = path.join(ROOT, 'features/templates/flows');

export const PUBLIC_DIR = path.join(ROOT, 'public');

export const SITEMAP_FILE = path.join(PUBLIC_DIR, 'sitemap.xml');

export const ROBOTS_FILE = path.join(PUBLIC_DIR, 'robots.txt');

export const STATIC_PATHS = ['/docs', '/docs/templates'];
