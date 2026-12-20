export type ColorWithAlpha = {
  color: string;
  alpha: number;
};

export const splitHexAlpha = (hex: string): ColorWithAlpha => {
  const clean = hex.replace('#', '');
  const alpha = clean.length === 8 ? parseInt(clean.slice(6, 8), 16) / 255 : 1;
  return { color: `#${clean.slice(0, 6)}`, alpha };
};

export const withAlpha = (hex: string, alpha: number) => {
  const { color, alpha: base } = splitHexAlpha(hex);
  const value = Math.round(Math.min(1, Math.max(0, base * alpha)) * 255)
    .toString(16)
    .padStart(2, '0');
  return `${color}${value}`;
};
