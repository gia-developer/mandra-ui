import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

export const TOKEN_FILES = {
  color: 'tokens/color.json',
  radius: 'tokens/radius.json',
  typography: 'tokens/typography.json',
  iconSize: 'tokens/icon-size.json',
};

export const OUTPUT_FILES = {
  css: 'global.css',
  tailwindColors: 'theme/generated/tailwind-colors.js',
  tailwindTypography: 'theme/generated/tailwind-typography.js',
  colors: 'theme/generated/colors.ts',
  typography: 'theme/generated/typography.ts',
  iconSize: 'theme/generated/icon-size.ts',
};

export const REM_BASE = 16;
