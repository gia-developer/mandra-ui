const RING_OFFSET = 2;

const RING_WIDTH = 4;

export const focusRingShadow = (offsetColor: string, ringColor: string) =>
  `0px 0px 0px ${RING_OFFSET}px ${offsetColor}, 0px 0px 0px ${RING_WIDTH}px ${ringColor}`;
