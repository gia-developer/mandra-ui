import { BACKDROP_BLUR } from './backdrop.constants';
import type { BackdropEllipse } from './backdrop.types';

const average = (a: number, b: number) => (a + b) / 2;

export const blurredEllipse = (ellipse: BackdropEllipse) => {
  const rx = ellipse.width / 2;
  const ry = ellipse.height / 2;
  const outerRx = rx + BACKDROP_BLUR;
  const outerRy = ry + BACKDROP_BLUR;
  return {
    cx: ellipse.x + rx,
    cy: ellipse.y + ry,
    rx: outerRx,
    ry: outerRy,
    edgeStop: average(rx / outerRx, ry / outerRy),
  };
};
