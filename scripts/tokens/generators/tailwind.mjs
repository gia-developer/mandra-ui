import { hasAlpha } from '../utils/color.mjs';
import { toJson, toRem } from '../utils/format.mjs';

export const generateTailwindColors = ({ color }) => {
  const colors = Object.fromEntries(
    color.colors.map((token) => [
      token.name,
      hasAlpha(token) ? `hsl(var(--${token.name}))` : `hsl(var(--${token.name}) / <alpha-value>)`,
    ])
  );
  return `module.exports = ${toJson(colors)};
`;
};

export const generateTailwindTypography = ({ typography }) => {
  const fontSize = Object.fromEntries(
    Object.entries(typography.sizes).map(([name, size]) => [
      name,
      [toRem(size.fontSize), { lineHeight: toRem(size.lineHeight) }],
    ])
  );
  const weights = typography.fontFamily.weights;
  const fontFamily = {
    sans: [weights.normal.asset],
    ...Object.fromEntries(
      Object.entries(weights).map(([name, weight]) => [`sans-${name}`, [weight.asset]])
    ),
  };
  return `module.exports = ${toJson({ fontSize, fontFamily })};
`;
};
