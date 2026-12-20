import { camelCase, toJson, toRem } from '../utils/format.mjs';

const themeMode = (color, radius, mode) =>
  Object.fromEntries([
    ...color.colors.map((token) => [camelCase(token.name), token[mode].value.toLowerCase()]),
    ['radius', toRem(radius.base.value)],
  ]);

export const generateThemeColors = ({ color, radius }) => `export const THEME = ${toJson({
  light: themeMode(color, radius, 'light'),
  dark: themeMode(color, radius, 'dark'),
})} as const;

export type ThemeMode = keyof typeof THEME;

export type ThemeToken = keyof (typeof THEME)['dark'];

export const DEFAULT_THEME_MODE: ThemeMode = '${color.defaultMode}';
`;

const styleKey = (style) => `${style.size}-${style.weight}${style.underline ? '-underline' : ''}`;

const styleClasses = (style) =>
  [`text-${style.size}`, `font-sans-${style.weight}`, style.underline ? 'underline' : null]
    .filter(Boolean)
    .join(' ');

export const generateThemeTypography = ({ typography }) => {
  const styles = Object.fromEntries(
    typography.styles.map((style) => [styleKey(style), styleClasses(style)])
  );
  const assets = Object.fromEntries(
    Object.entries(typography.fontFamily.weights).map(([name, weight]) => [name, weight.asset])
  );
  return `export const TYPOGRAPHY = ${toJson(styles)} as const;

export type TypographyVariant = keyof typeof TYPOGRAPHY;

export const FONT_FAMILY = ${toJson(assets)} as const;

export type FontWeight = keyof typeof FONT_FAMILY;
`;
};

export const generateThemeIconSize = ({
  iconSize,
}) => `export const ICON_SIZE = ${toJson(iconSize.sizes)} as const;

export type IconSize = keyof typeof ICON_SIZE;

export const ICON_STROKE_WIDTH = ${iconSize.strokeWidth};
`;
