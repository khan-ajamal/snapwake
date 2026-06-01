// typography.ts — font + type-scale tokens, ported from the prototype's CSS
// (Bricolage Grotesque display, Hanken Grotesk UI, Space Mono readout).
// Fonts are embedded at build time via the expo-font config plugin; these
// strings are the iOS PostScript names of the embedded faces.

export const fontFamily = {
  // Bricolage Grotesque — display / clock
  display: "BricolageGrotesque-Bold", // 700, headlines
  displayClock: "BricolageGrotesque-SemiBold", // 600, the big clock
  displayHeavy: "BricolageGrotesque-ExtraBold", // 800, the AWAKE stamp
  // Hanken Grotesk — UI
  ui: "HankenGrotesk-Regular", // 400
  uiMedium: "HankenGrotesk-Medium", // 500
  uiSemibold: "HankenGrotesk-SemiBold", // 600
  uiBold: "HankenGrotesk-Bold", // 700
  // Space Mono — forensic readouts
  mono: "SpaceMono-Regular", // 400
  monoBold: "SpaceMono-Bold", // 700
} as const;

/**
 * Letter-spacing in the design is authored in `em`; React Native's
 * `letterSpacing` is absolute px. These are the em ratios — multiply by the
 * font size to get the px value (see the text atoms).
 */
export const tracking = {
  display: -0.02,
  clock: -0.03,
  eyebrow: 0.18,
} as const;
