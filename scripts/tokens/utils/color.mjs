const round = (value, digits = 1) => Number(value.toFixed(digits));

export const hexToHsl = (hex) => {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const alpha = clean.length === 8 ? round(parseInt(clean.slice(6, 8), 16) / 255, 2) : 1;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;
  let hue = 0;
  let saturation = 0;
  if (max !== min) {
    const delta = max - min;
    saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    if (max === r) hue = (g - b) / delta + (g < b ? 6 : 0);
    else if (max === g) hue = (b - r) / delta + 2;
    else hue = (r - g) / delta + 4;
    hue *= 60;
  }
  return { h: round(hue), s: round(saturation * 100), l: round(lightness * 100), alpha };
};

export const hslChannels = (hex) => {
  const { h, s, l, alpha } = hexToHsl(hex);
  const base = `${h} ${s}% ${l}%`;
  return alpha < 1 ? `${base} / ${alpha}` : base;
};

export const hasAlpha = (token) =>
  hexToHsl(token.dark.value).alpha < 1 || hexToHsl(token.light.value).alpha < 1;
