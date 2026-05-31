// text.tsx — typographic atoms, ported from the prototype's CSS helpers
// (.display, .clock-num, .eyebrow, .mono) plus the base UI text. Colours follow
// the active sky theme; letter-spacing is derived from the em ratios.

import type { ReactNode } from 'react';
import { Text, type StyleProp, type TextStyle } from 'react-native';
import { useUnistyles } from 'react-native-unistyles';
import { fontFamily, tracking } from '../theme/typography';

interface TextProps {
  children: ReactNode;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  selectable?: boolean;
}

type UIWeight = 'regular' | 'medium' | 'semibold' | 'bold';
const UI_FAMILY: Record<UIWeight, string> = {
  regular: fontFamily.ui,
  medium: fontFamily.uiMedium,
  semibold: fontFamily.uiSemibold,
  bold: fontFamily.uiBold,
};

/** Bricolage Grotesque headline. `heavy` uses the 800 face (the AWAKE stamp). */
export function Display({ children, size = 38, color, style, heavy, ...rest }: TextProps & { heavy?: boolean }) {
  const { theme } = useUnistyles();
  return (
    <Text
      {...rest}
      style={[
        {
          fontFamily: heavy ? fontFamily.displayHeavy : fontFamily.display,
          fontSize: size,
          letterSpacing: tracking.display * size,
          color: color ?? theme.text,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

/** The big tabular clock readout (Bricolage SemiBold). */
export function ClockNum({ children, size = 58, color, style, ...rest }: TextProps) {
  const { theme } = useUnistyles();
  return (
    <Text
      {...rest}
      style={[
        {
          fontFamily: fontFamily.displayClock,
          fontSize: size,
          letterSpacing: tracking.clock * size,
          color: color ?? theme.text,
          fontVariant: ['tabular-nums'],
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

/** Uppercase mono label (Space Mono), defaults to the faint colour. */
export function Eyebrow({ children, size = 11, color, style, ...rest }: TextProps) {
  const { theme } = useUnistyles();
  return (
    <Text
      {...rest}
      style={[
        {
          fontFamily: fontFamily.mono,
          fontSize: size,
          letterSpacing: tracking.eyebrow * size,
          textTransform: 'uppercase',
          color: color ?? theme.faint,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

/** Space Mono readout, defaults to the dim colour. `bold` uses the 700 face. */
export function Mono({ children, size = 13, color, style, bold, ...rest }: TextProps & { bold?: boolean }) {
  const { theme } = useUnistyles();
  return (
    <Text
      {...rest}
      style={[
        { fontFamily: bold ? fontFamily.monoBold : fontFamily.mono, fontSize: size, color: color ?? theme.dim },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

/** Base UI text (Hanken Grotesk). */
export function AppText({ children, size = 16, color, style, weight = 'regular', ...rest }: TextProps & { weight?: UIWeight }) {
  const { theme } = useUnistyles();
  return (
    <Text {...rest} style={[{ fontFamily: UI_FAMILY[weight], fontSize: size, color: color ?? theme.text }, style]}>
      {children}
    </Text>
  );
}
