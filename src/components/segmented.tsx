// segmented.tsx — iOS-native segmented control via SwiftUI Picker (@expo/ui/swift-ui).
// Real SwiftUI segmented styling + animation, tinted to the accent and forced to the
// active sky's colour scheme through modifiers. Keeps our value-based API so callers
// don't change. (Sky is decoupled from OS dark mode, hence the explicit colorScheme.)

import { Host, Picker, Text } from "@expo/ui/swift-ui";
import {
  environment,
  pickerStyle,
  tag,
  tint,
} from "@expo/ui/swift-ui/modifiers";
import type { StyleProp, ViewStyle } from "react-native";
import { withUnistyles } from "react-native-unistyles";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

export interface SegmentedProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  style?: StyleProp<ViewStyle>;
}

const UniPicker = withUnistyles(Picker, (theme) => ({
  modifiers: [
    pickerStyle("segmented"),
    tint(theme.accent),
    environment("colorScheme", theme.sky === "day" ? "light" : "dark"),
  ],
}));

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  style,
}: SegmentedProps<T>) {
  return (
    <Host
      matchContents={{ vertical: true }}
      style={[{ alignSelf: "stretch" }, style]}
    >
      <UniPicker
        selection={value}
        onSelectionChange={(selection) => onChange(selection as T)}
      >
        {options.map((o) => (
          <Text key={o.value} modifiers={[tag(o.value)]}>
            {o.label}
          </Text>
        ))}
      </UniPicker>
    </Host>
  );
}
