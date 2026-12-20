import { OUTPUT_FILES, TOKEN_FILES } from './constants.mjs';
import { generateCss } from './generators/css.mjs';
import { generateTailwindColors, generateTailwindTypography } from './generators/tailwind.mjs';
import {
  generateThemeColors,
  generateThemeIconSize,
  generateThemeTypography,
} from './generators/theme.mjs';
import { readJson, writeFile } from './utils/files.mjs';

const tokens = Object.fromEntries(
  Object.entries(TOKEN_FILES).map(([name, path]) => [name, readJson(path)])
);

const outputs = {
  css: generateCss,
  tailwindColors: generateTailwindColors,
  tailwindTypography: generateTailwindTypography,
  colors: generateThemeColors,
  typography: generateThemeTypography,
  iconSize: generateThemeIconSize,
};

Object.entries(outputs).forEach(([name, generate]) =>
  writeFile(OUTPUT_FILES[name], generate(tokens))
);

console.log(
  `Built ${tokens.color.colors.length} colors, ${tokens.typography.styles.length} text styles and ${
    Object.keys(tokens.iconSize.sizes).length
  } icon sizes.`
);
