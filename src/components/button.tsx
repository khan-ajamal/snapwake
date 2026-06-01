// button.tsx — the prototype's .btn (coral gradient + glass variants).
// Coral: a ~170deg accent gradient with a glow shadow. Glass: themed surface.
// The gradient colours come through withUnistyles (theme → props) and the
// shadow/surface through StyleSheet.create — no useUnistyles.

import type { ReactNode } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, withUnistyles } from "react-native-unistyles";
import { Pressable } from "./pressable";
import { AppText } from "./text";

const UniGradient = withUnistyles(LinearGradient, (theme) => ({
  colors: [theme.accentBright, theme.accentDeep] as [string, string],
}));

const styles = StyleSheet.create((theme) => ({
  coral: {
    borderRadius: 999,
    boxShadow: `0 8px 26px -8px ${theme.glow}, inset 0 1px 0 rgba(255,255,255,0.3)`,
  },
  glass: {
    borderRadius: 999,
    backgroundColor: theme.surface,
    borderWidth: 0.5,
    borderColor: theme.hairline,
  },
}));

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: "coral" | "glass";
  icon?: ReactNode;
  iconPosition?: "leading" | "trailing";
  height?: number;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Button({
  label,
  onPress,
  variant = "coral",
  icon,
  iconPosition = "leading",
  height = 56,
  disabled,
  style,
}: ButtonProps) {
  const isCoral = variant === "coral";

  const inner = (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 9,
        height,
        paddingHorizontal: 20,
      }}
    >
      {iconPosition === "leading" ? icon : null}
      <AppText weight="semibold" size={17} tone={isCoral ? "onAccent" : "text"}>
        {label}
      </AppText>
      {iconPosition === "trailing" ? icon : null}
    </View>
  );

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      scale={0.955}
      style={style}
    >
      {isCoral ? (
        <UniGradient
          start={{ x: 0.4, y: 0 }}
          end={{ x: 0.6, y: 1 }}
          style={styles.coral}
        >
          {inner}
        </UniGradient>
      ) : (
        <View style={styles.glass}>{inner}</View>
      )}
    </Pressable>
  );
}
