import type { BackdropLayout } from './backdrop.types';

export const BACKDROP_BLUR = 64;

export const BACKDROP_FILL_OPACITY = 1;

export const BACKDROP_SOFT_OPACITY = 0.5;

export const BACKDROP_EDGE_OPACITY = 0.75;

export const BACKDROP_LAYOUTS = {
  'screen-bottom': {
    width: 320,
    height: 384,
    ellipses: [
      {
        x: -48,
        y: 230,
        width: 416,
        height: 230,
        token: 'glowPrimary',
        opacity: BACKDROP_FILL_OPACITY,
      },
      {
        x: -96,
        y: 346,
        width: 192,
        height: 84,
        token: 'glowAgent',
        opacity: BACKDROP_FILL_OPACITY,
      },
      {
        x: 109,
        y: 347,
        width: 272,
        height: 108,
        token: 'glowPrimary',
        opacity: BACKDROP_SOFT_OPACITY,
      },
      {
        x: 176,
        y: 353,
        width: 192,
        height: 61,
        token: 'glowAgent',
        opacity: BACKDROP_SOFT_OPACITY,
      },
    ],
  },
  'screen-top': {
    width: 320,
    height: 384,
    ellipses: [
      {
        x: -48,
        y: -77,
        width: 416,
        height: 230,
        token: 'glowPrimary',
        opacity: BACKDROP_FILL_OPACITY,
      },
      {
        x: -96,
        y: -46,
        width: 192,
        height: 84,
        token: 'glowAgent',
        opacity: BACKDROP_FILL_OPACITY,
      },
      {
        x: 109,
        y: -70,
        width: 272,
        height: 108,
        token: 'glowPrimary',
        opacity: BACKDROP_SOFT_OPACITY,
      },
      {
        x: 176,
        y: -31,
        width: 192,
        height: 61,
        token: 'glowAgent',
        opacity: BACKDROP_SOFT_OPACITY,
      },
    ],
  },
  'post-bottom': {
    width: 320,
    height: 320,
    ellipses: [
      {
        x: -120,
        y: 265,
        width: 560,
        height: 150,
        token: 'glowPrimary',
        opacity: BACKDROP_FILL_OPACITY,
      },
      { x: 10, y: 305, width: 300, height: 80, token: 'glowAgent', opacity: BACKDROP_FILL_OPACITY },
    ],
  },
} as const satisfies Record<string, BackdropLayout>;

export type BackdropLayoutKey = keyof typeof BACKDROP_LAYOUTS;
