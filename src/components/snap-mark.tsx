// snap-mark.tsx — the SnapWake brand mark, ported from logo.jsx to
// react-native-svg so it tints with the active accent. A rising sun whose rays
// read as aperture blades, on a horizon line. `bar={false}` = the bar-less
// radiant sun used as the rising sun in the success celebration.

import type { StyleProp, ViewStyle } from 'react-native';
import Svg, { Circle, Polygon, Rect } from 'react-native-svg';

const cx = 100;
const cy = 86;
const rc = 19; // central sun circle
const r0 = 25; // inner radius of rays
const r1 = 84; // outer radius of rays
const N = 7; // ray count (top one sits centered, like the icon)
const startA = 6;
const endA = 174;
const gap = 5;
const span = (endA - startA - gap * (N - 1)) / N;

const rad = (d: number) => (d * Math.PI) / 180;
const px = (a: number, r: number) => (cx + r * Math.cos(rad(a))).toFixed(2);
const py = (a: number, r: number) => (cy - r * Math.sin(rad(a))).toFixed(2);

function buildWedges(): string[] {
  const wedges: string[] = [];
  for (let i = 0; i < N; i++) {
    const a0 = startA + i * (span + gap);
    const steps = 5;
    const pts: string[] = [];
    for (let s = 0; s <= steps; s++) {
      const a = a0 + (span * s) / steps;
      pts.push(`${px(a, r1)},${py(a, r1)}`);
    }
    for (let s = steps; s >= 0; s--) {
      const a = a0 + (span * s) / steps;
      pts.push(`${px(a, r0)},${py(a, r0)}`);
    }
    wedges.push(pts.join(' '));
  }
  return wedges;
}

const WEDGES = buildWedges();

export interface SnapMarkProps {
  size?: number;
  color?: string;
  /** Whether to draw the horizon bar (true for the icon/onboarding, false for the rising sun). */
  bar?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function SnapMark({ size = 120, color = '#000', bar = true, style }: SnapMarkProps) {
  const vh = bar ? 128 : 108;
  return (
    <Svg width={size} height={(size * vh) / 200} viewBox={`0 0 200 ${vh}`} fill={color} style={style}>
      {WEDGES.map((points, i) => (
        <Polygon key={i} points={points} />
      ))}
      <Circle cx={cx} cy={cy} r={rc} />
      {bar && <Rect x={5} y={113} width={190} height={11.5} rx={5.75} />}
    </Svg>
  );
}
