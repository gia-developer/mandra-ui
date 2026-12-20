export const ICON_SIZE = {
  "xs": 14,
  "sm": 16,
  "default": 20,
  "lg": 24,
  "xl": 28,
  "2xl": 40
} as const;

export type IconSize = keyof typeof ICON_SIZE;

export const ICON_STROKE_WIDTH = 2;
