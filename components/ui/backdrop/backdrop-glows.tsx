import { StyleSheet, View } from 'react-native';
import Svg, { Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';

import { useThemeColors } from '@/hooks/use-theme-colors';
import { splitHexAlpha } from '@/lib/color';

import { BACKDROP_EDGE_OPACITY } from './backdrop.constants';
import type { BackdropLayout } from './backdrop.types';
import { blurredEllipse } from './backdrop.utils';

export function BackdropGlows({ layout }: { layout: BackdropLayout }) {
  const colors = useThemeColors();

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        preserveAspectRatio="none">
        <Defs>
          {layout.ellipses.map((ellipse, index) => {
            const { color, alpha } = splitHexAlpha(colors[ellipse.token]);
            const { edgeStop } = blurredEllipse(ellipse);
            const opacity = alpha * ellipse.opacity;
            return (
              <RadialGradient
                key={index}
                id={`backdrop-glow-${index}`}
                cx="50%"
                cy="50%"
                rx="50%"
                ry="50%">
                <Stop offset={0} stopColor={color} stopOpacity={opacity} />
                <Stop
                  offset={edgeStop}
                  stopColor={color}
                  stopOpacity={opacity * BACKDROP_EDGE_OPACITY}
                />
                <Stop offset={1} stopColor={color} stopOpacity={0} />
              </RadialGradient>
            );
          })}
        </Defs>
        {layout.ellipses.map((ellipse, index) => {
          const { cx, cy, rx, ry } = blurredEllipse(ellipse);
          return (
            <Ellipse
              key={index}
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              fill={`url(#backdrop-glow-${index})`}
            />
          );
        })}
      </Svg>
    </View>
  );
}
