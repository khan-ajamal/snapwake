// snap-logo.tsx — the real SnapWake brand mark (assets/images/snapwake.svg),
// ported to react-native-svg: a sunrise dome with a center hole + three ray
// cut-outs (aperture blades) on a horizon bar.
//
// The fill follows the active accent via withUnistyles (theme → `color` prop),
// which re-renders the SVG so the fill updates reactively. Pass `color` to
// override, or `bar={false}` for the bar-less radiant sun (success screen).

import { useId } from "react";
import Svg, { G, Mask, Path, Rect } from "react-native-svg";
import { withUnistyles } from "react-native-unistyles";

const VB_W = 750;
const VB_H = 382;
const RATIO = VB_H / VB_W;

const DOME =
  "M89.0037 294.645C89.0037 217.956 119.089 144.409 172.64 90.182C226.192 35.9551 298.824 5.49078 374.557 5.49078C450.291 5.49078 522.922 35.9551 576.474 90.182C630.026 144.409 660.111 217.956 660.111 294.645H89.0037Z";
const HOLE_CIRCLE =
  "M376.123 328.19C420.527 328.19 456.523 292.207 456.523 247.82C456.523 203.433 420.527 167.45 376.123 167.45C331.719 167.45 295.723 203.433 295.723 247.82C295.723 292.207 331.719 328.19 376.123 328.19Z";
const HOLE_RAY_LEFT = "M376.123 248L138.123 133.647V86L376.123 248Z";
const HOLE_RAY_RIGHT = "M376.123 248L613.123 133.647V86L376.123 248Z";
const HOLE_RAY_TOP = "M376.123 248L441.123 3H397.79L376.123 248Z";

export interface SnapLogoBaseProps {
  size?: number;
  color?: string;
  /** Draw the horizon bar (default true). */
  bar?: boolean;
}

function SnapLogoBase({
  size = 120,
  color = "#F86E42",
  bar = true,
}: SnapLogoBaseProps) {
  const maskId = useId();
  return (
    <Svg
      width={size}
      height={size * RATIO}
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      fill="none"
    >
      {bar ? (
        <Rect
          y={312.768}
          width={749.114}
          height={69.1993}
          rx={34.5996}
          fill={color}
        />
      ) : null}
      <Mask
        id={maskId}
        maskUnits="userSpaceOnUse"
        x={0}
        y={0}
        width={VB_W}
        height={VB_H}
      >
        <Path d={`M749.123 0H0.123016V382H749.123V0Z`} fill="white" />
        <Path d={HOLE_CIRCLE} fill="black" />
        <Path d={HOLE_RAY_LEFT} fill="black" />
        <Path d={HOLE_RAY_RIGHT} fill="black" />
        <Path d={HOLE_RAY_TOP} fill="black" />
      </Mask>
      <G mask={`url(#${maskId})`}>
        <Path d={DOME} fill={color} />
      </G>
    </Svg>
  );
}

export const SnapLogo = withUnistyles(SnapLogoBase, (theme) => ({
  color: theme.accent,
}));
