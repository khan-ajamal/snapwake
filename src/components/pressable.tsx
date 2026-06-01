// pressable.tsx — adds the prototype's springy press-scale to anything.
// Ported from shared.jsx <Pressable>: scales down on press, springs back.

import { useState, type PropsWithChildren } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Pressable as RNPressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
} from "react-native-reanimated";
import { DURATION, EASE } from "../theme/motion";

export interface PressableProps extends PropsWithChildren {
  onPress?: () => void;
  /** Scale while pressed (default 0.95, matching the prototype). */
  scale?: number;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Pressable({
  children,
  onPress,
  scale = 0.95,
  disabled,
  style,
}: PressableProps) {
  // Drive the spring from React state (rather than writing a shared value in
  // handlers) so it stays compatible with the React Compiler immutability rule.
  const [down, setDown] = useState(false);
  const progress = useDerivedValue(
    () =>
      withTiming(down ? scale : 1, {
        duration: DURATION.press,
        easing: EASE.spring,
      }),
    [down, scale],
  );
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: progress.value }],
  }));

  return (
    <RNPressable
      onPressIn={() => !disabled && setDown(true)}
      onPressOut={() => setDown(false)}
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
    >
      <Animated.View
        style={[animatedStyle, style, disabled && { opacity: 0.4 }]}
      >
        {children}
      </Animated.View>
    </RNPressable>
  );
}
