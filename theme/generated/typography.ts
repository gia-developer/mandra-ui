export const TYPOGRAPHY = {
  "xs-normal": "text-xs font-sans-normal",
  "xs-medium": "text-xs font-sans-medium",
  "xs-semibold": "text-xs font-sans-semibold",
  "sm-normal": "text-sm font-sans-normal",
  "sm-medium": "text-sm font-sans-medium",
  "base-normal": "text-base font-sans-normal",
  "base-medium": "text-base font-sans-medium",
  "lg-medium": "text-lg font-sans-medium",
  "xl-medium": "text-xl font-sans-medium",
  "xl-semibold": "text-xl font-sans-semibold",
  "2xl-semibold": "text-2xl font-sans-semibold",
  "3xl-semibold": "text-3xl font-sans-semibold",
  "4xl-semibold": "text-4xl font-sans-semibold",
  "5xl-semibold": "text-5xl font-sans-semibold",
  "sm-medium-underline": "text-sm font-sans-medium underline",
  "base-medium-underline": "text-base font-sans-medium underline",
  "lg-medium-underline": "text-lg font-sans-medium underline",
  "8xl-semibold": "text-8xl font-sans-semibold"
} as const;

export type TypographyVariant = keyof typeof TYPOGRAPHY;

export const FONT_FAMILY = {
  "normal": "FiraSans_400Regular",
  "medium": "FiraSans_500Medium",
  "semibold": "FiraSans_600SemiBold"
} as const;

export type FontWeight = keyof typeof FONT_FAMILY;
