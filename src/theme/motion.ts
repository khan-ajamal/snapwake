// motion.ts — easing curves & durations ported from the prototype's CSS tokens
// (--ease-out / --ease-spring / --ease-in-out), for use with reanimated.

import { Easing } from 'react-native-reanimated';

export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  spring: Easing.bezier(0.34, 1.56, 0.64, 1), // overshoots — the signature springy feel
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
};

export const DURATION = {
  press: 180,
  toggle: 280,
  sky: 900,
};
