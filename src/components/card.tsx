// card.tsx — the surface card from the prototype's `.card` (surface bg,
// hairline border, 28px continuous-radius corners). Themed via Unistyles.

import type { PropsWithChildren } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

export interface CardProps extends PropsWithChildren {
  style?: StyleProp<ViewStyle>;
}

export function Card({ children, style }: CardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create((theme) => ({
  card: {
    backgroundColor: theme.surface,
    borderWidth: 0.5,
    borderColor: theme.hairline,
    borderRadius: 28,
    borderCurve: "continuous",
  },
}));
