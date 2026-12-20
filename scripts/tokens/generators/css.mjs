import { hslChannels } from '../utils/color.mjs';
import { toRem } from '../utils/format.mjs';

const variables = (color, radius, mode) =>
  [
    ...color.colors.map((token) => `    --${token.name}: ${hslChannels(token[mode].value)};`),
    `    --radius: ${toRem(radius.base.value)};`,
  ].join('\n');

export const generateCss = ({ color, radius }) => `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
${variables(color, radius, 'light')}
  }

  .dark:root {
${variables(color, radius, 'dark')}
  }
}
`;
