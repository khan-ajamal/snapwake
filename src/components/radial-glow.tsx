// radial-glow.tsx — a soft circular glow, used everywhere the prototype used
// `radial-gradient(circle, color, transparent N%)` (sun, horizon pools, the
// hero-card glow, daybreak bloom, accent-swatch halos). React Native has no
// radial-gradient primitive, so we render one with react-native-svg.
//
// Callers size and position it (usually absolutely); the gradient itself is
// centred and fades to transparent at the edge.

import { useId } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";

export interface GlowStop {
  /** 0 (centre) → 1 (edge). */
  offset: number;
  color: string;
  opacity?: number;
}

export interface RadialGlowProps {
  /** Square render size in px. */
  size: number;
  /** Inner → outer colour stops. A trailing transparent stop is added if missing. */
  stops: GlowStop[];
  /** Gradient centre as a fraction of the box (default centred). */
  cx?: number;
  cy?: number;
  /** Gradient radius as a fraction of the box (default 0.5 = touches the edge). */
  r?: number;
  style?: StyleProp<ViewStyle>;
}

export function RadialGlow({
  size,
  stops,
  cx = 0.5,
  cy = 0.5,
  r = 0.5,
  style,
}: RadialGlowProps) {
  const id = useId();
  const last = stops[stops.length - 1];
  const resolved =
    last && last.opacity === 0
      ? stops
      : [...stops, { offset: 1, color: last?.color ?? "#000", opacity: 0 }];

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={style}
      pointerEvents="none"
    >
      <Defs>
        <RadialGradient
          id={id}
          cx={`${cx * 100}%`}
          cy={`${cy * 100}%`}
          r={`${r * 100}%`}
        >
          {resolved.map((s, i) => (
            <Stop
              key={i}
              offset={s.offset}
              stopColor={s.color}
              stopOpacity={s.opacity ?? 1}
            />
          ))}
        </RadialGradient>
      </Defs>
      <Rect x={0} y={0} width={100} height={100} fill={`url(#${id})`} />
    </Svg>
  );
}
