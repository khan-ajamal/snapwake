import { NativeTabs } from "expo-router/unstable-native-tabs";
import { withUnistyles } from "react-native-unistyles";

// Tab tint follows the active accent via withUnistyles (theme → props), so the
// layout doesn't subscribe to the theme with useUnistyles.
const UniNativeTabs = withUnistyles(NativeTabs, (theme) => ({
  tintColor: theme.accent,
  iconColor: { default: theme.faint, selected: theme.accent },
}));

export default function TabsLayout() {
  return (
    <UniNativeTabs>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon
          sf={{ default: "bell", selected: "bell.fill" }}
        />
        <NativeTabs.Trigger.Label>Alarms</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="streak">
        <NativeTabs.Trigger.Icon
          sf={{ default: "flame", selected: "flame.fill" }}
        />
        <NativeTabs.Trigger.Label>Streak</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="settings">
        <NativeTabs.Trigger.Icon
          sf={{ default: "gearshape", selected: "gearshape.fill" }}
        />
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </UniNativeTabs>
  );
}
