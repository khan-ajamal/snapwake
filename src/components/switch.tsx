// switch.tsx — iOS-style toggle, ported from shared.jsx <Switch>.
// The track recolors to the accent and the knob slides with a spring.

import { Pressable } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
} from "react-native-reanimated";
import { withUnistyles } from "react-native-unistyles";
import { DURATION, EASE } from "../theme/motion";

const TRACK_OFF = "rgba(120, 120, 140, 0.35)";

export interface SwitchProps {
  value: boolean;
  onValueChange: (next: boolean) => void;
  /** "On" track colour (injected from the active accent by default). */
  color?: string;
}

function SwitchBase({ value, onValueChange, color = "#f86e42" }: SwitchProps) {
  const progress = useDerivedValue(
    () =>
      withTiming(value ? 1 : 0, {
        duration: DURATION.toggle,
        easing: EASE.spring,
      }),
    [value],
  );

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [TRACK_OFF, color],
    ),
  }));
  const knobStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.value * 20 }],
  }));

  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
    >
      <Animated.View
        style={[
          {
            width: 52,
            height: 32,
            borderRadius: 999,
            padding: 2,
            justifyContent: "center",
          },
          trackStyle,
        ]}
      >
        <Animated.View
          style={[
            {
              width: 28,
              height: 28,
              borderRadius: 999,
              backgroundColor: "#fff",
              boxShadow: "0 2px 5px rgba(0,0,0,0.25)",
            },
            knobStyle,
          ]}
        />
      </Animated.View>
    </Pressable>
  );
}

// The "on" colour follows the active accent via withUnistyles, so callers don't
// need useUnistyles just to tint a toggle.
export const Switch = withUnistyles(SwitchBase, (theme) => ({
  color: theme.accent,
}));
