// icon.tsx — SnapWake line icons (UI + household challenge items), ported from
// the prototype's icons.jsx to react-native-svg. Single-weight, iOS-flavored.
// Stroke inherits from the root `color`; the few filled bits use currentColor.

import type { StyleProp, ViewStyle } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { StyleSheet } from "react-native-unistyles";
import { toneColor, type Tone } from "../theme/tones";

export type IconName =
  // UI
  | "bell"
  | "clock"
  | "plus"
  | "chart"
  | "gear"
  | "chevL"
  | "chevR"
  | "chevD"
  | "x"
  | "check"
  | "flame"
  | "camera"
  | "bolt"
  | "moon"
  | "sun"
  | "repeat"
  | "sound"
  | "trash"
  | "sliders"
  | "zap"
  | "target"
  | "sparkle"
  | "bed"
  | "arrowR"
  | "info"
  | "shield"
  // household items
  | "mug"
  | "toothbrush"
  | "shoe"
  | "plant"
  | "book"
  | "remote"
  | "bottle"
  | "keys"
  | "lamp"
  | "headphones"
  | "spoon"
  | "glasses";

const PATHS: Record<IconName, React.ReactNode> = {
  // ---- UI ----
  bell: (
    <>
      <Path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" />
      <Path d="M10 19a2 2 0 0 0 4 0" />
    </>
  ),
  clock: (
    <>
      <Circle cx={12} cy={12} r={8.5} />
      <Path d="M12 7.5V12l3 2" />
    </>
  ),
  plus: <Path d="M12 5v14M5 12h14" />,
  chart: <Path d="M5 19V10M12 19V5M19 19v-6" />,
  gear: (
    <>
      <Circle cx={12} cy={12} r={3.2} />
      <Path d="M12 3v2.2M12 18.8V21M21 12h-2.2M5.2 12H3M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6M18.4 18.4l-1.6-1.6M7.2 7.2 5.6 5.6" />
    </>
  ),
  chevL: <Path d="M14.5 5 8 12l6.5 7" />,
  chevR: <Path d="M9.5 5 16 12l-6.5 7" />,
  chevD: <Path d="M5 9.5 12 16l7-6.5" />,
  x: <Path d="M6 6l12 12M18 6 6 18" />,
  check: <Path d="M5 12.5 10 17 19 7" />,
  flame: (
    <Path d="M12 3c.5 3-2.5 4-2.5 7A2.5 2.5 0 0 0 12 12.5 2.5 2.5 0 0 0 14 8c2 1.5 3 3.5 3 6a5 5 0 0 1-10 0c0-4 3.5-5 5-11Z" />
  ),
  camera: (
    <>
      <Path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2L8 5h8l1.5 2h2A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5Z" />
      <Circle cx={12} cy={13} r={3.5} />
    </>
  ),
  bolt: <Path d="M13 2 5 13h6l-1 9 8-12h-6Z" />,
  moon: <Path d="M20 13.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 9.5Z" />,
  sun: (
    <>
      <Circle cx={12} cy={12} r={4.2} />
      <Path d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.4 5.6l-1.4 1.4M7 17l-1.4 1.4M18.4 18.4 17 17M7 7 5.6 5.6" />
    </>
  ),
  repeat: (
    <>
      <Path d="M4 9a4 4 0 0 1 4-4h9" />
      <Path d="m14 2 3 3-3 3" />
      <Path d="M20 15a4 4 0 0 1-4 4H7" />
      <Path d="m10 22-3-3 3-3" />
    </>
  ),
  sound: (
    <>
      <Path d="M4 9v6h4l5 4V5L8 9Z" />
      <Path d="M16.5 8.5a5 5 0 0 1 0 7" />
    </>
  ),
  trash: <Path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13" />,
  sliders: (
    <>
      <Path d="M4 8h10M18 8h2M4 16h2M10 16h10" />
      <Circle cx={16} cy={8} r={2} />
      <Circle cx={8} cy={16} r={2} />
    </>
  ),
  zap: <Path d="M5 13h5l-1.5 7L19 9h-5l1.5-7L5 13Z" />,
  target: (
    <>
      <Circle cx={12} cy={12} r={8.5} />
      <Circle cx={12} cy={12} r={4} />
      <Circle cx={12} cy={12} r={0.6} fill="currentColor" />
    </>
  ),
  sparkle: (
    <Path d="M12 3c.6 4.2 1.8 5.4 6 6-4.2.6-5.4 1.8-6 6-.6-4.2-1.8-5.4-6-6 4.2-.6 5.4-1.8 6-6Z" />
  ),
  bed: (
    <Path d="M3 18V8M3 12h13a4 4 0 0 1 4 4v2M3 18h18M7 12V9a1 1 0 0 1 1-1h3" />
  ),
  arrowR: <Path d="M4 12h15M13 6l6 6-6 6" />,
  info: (
    <>
      <Circle cx={12} cy={12} r={8.5} />
      <Path d="M12 11v5M12 8.2v.2" />
    </>
  ),
  shield: (
    <>
      <Path d="M12 3 5 5.5V11c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V5.5Z" />
      <Path d="m9 12 2 2 4-4" />
    </>
  ),

  // ---- household challenge items ----
  mug: (
    <>
      <Path d="M5 8h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z" />
      <Path d="M16 10h2.5a2.5 2.5 0 0 1 0 5H16" />
    </>
  ),
  toothbrush: (
    <>
      <Path d="m4 20 8.5-8.5" />
      <Path d="M13 11.5 18 6.5a2.2 2.2 0 0 0-3-3l-5 5" />
      <Path d="m12 6 1.5-1.5M14 8l1.5-1.5" />
    </>
  ),
  shoe: <Path d="M3 16v-5l4 1 3-4 2 4c2 1 5 1.5 8 3.5.8.5 1 1.5 1 2.5H3Z" />,
  plant: (
    <>
      <Path d="M8 21h8M9 21l.5-6M15 21l-.5-6" />
      <Path d="M12 15c-3 0-5-2-5-5 3 0 5 1 5 5ZM12 15c3 0 5-2.5 5-6-3 0-5 2-5 6Z" />
    </>
  ),
  book: (
    <>
      <Path d="M5 4h9a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H5Z" />
      <Path d="M19 6v13a2 2 0 0 0-2-2" />
      <Path d="M16 6a2 2 0 0 1 2-2h1v13" />
    </>
  ),
  remote: (
    <>
      <Rect x={8} y={2.5} width={8} height={19} rx={3} />
      <Circle cx={12} cy={6.5} r={1.1} />
      <Path d="M10.5 10h3M10.5 12.5h3M10.5 15h3" />
    </>
  ),
  bottle: (
    <>
      <Path d="M10 2h4v2.5l1.2 2.4a4 4 0 0 1 .8 2.4V19a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9.3a4 4 0 0 1 .8-2.4L10 4.5Z" />
      <Path d="M9 12h6" />
    </>
  ),
  keys: (
    <>
      <Circle cx={7} cy={9} r={3.5} />
      <Path d="m9.5 11.5 8 8M15 17l2-2M17.5 19.5 20 17" />
    </>
  ),
  lamp: (
    <>
      <Path d="M8 3h6l3 7H5Z" />
      <Path d="M11 10v8M8 21h6" />
    </>
  ),
  headphones: (
    <>
      <Path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <Rect x={3} y={13.5} width={4} height={6.5} rx={1.6} />
      <Rect x={17} y={13.5} width={4} height={6.5} rx={1.6} />
    </>
  ),
  spoon: (
    <>
      <Path d="M12 13v8" />
      <Path d="M12 13c-2.2 0-3.5-1.8-3.5-4.5S9.8 3 12 3s3.5 2.8 3.5 5.5S14.2 13 12 13Z" />
    </>
  ),
  glasses: (
    <>
      <Circle cx={6.5} cy={14} r={3.5} />
      <Circle cx={17.5} cy={14} r={3.5} />
      <Path d="M10 13.5c.7-1 3.3-1 4 0M3 12l2-5h2M21 12l-2-5h-2" />
    </>
  ),
};

export interface IconProps {
  name: IconName;
  size?: number;
  /** Stroke width (the prototype's `sw`). */
  sw?: number;
  /** Semantic colour from the active theme (default `text`). */
  tone?: Tone;
  /** Raw colour override; wins over `tone`. */
  color?: string;
  style?: StyleProp<ViewStyle>;
}

// The tint flows in through `style.color`, which react-native-svg resolves as
// `currentColor` for the stroked/filled paths — so it restyles with the theme
// natively, without useUnistyles re-rendering this component.
const styles = StyleSheet.create((theme) => ({
  tint: (tone: Tone, override: string | undefined) => ({
    color: toneColor(theme, tone, override),
  }),
}));

export function Icon({
  name,
  size = 24,
  sw = 1.8,
  tone = "text",
  color,
  style,
}: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={[styles.tint(tone, color) as unknown as ViewStyle, style]}
    >
      {PATHS[name]}
    </Svg>
  );
}
