import { ScrollView, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet } from "react-native-unistyles";
import { Card } from "@/components/card";
import { Pressable } from "@/components/pressable";
import { Segmented } from "@/components/segmented";
import {
  SettingChip,
  SettingsGroup,
  SettingsRow,
} from "@/components/settings-row";
import { SkyBackground } from "@/components/sky-background";
import { SnapLogo } from "@/components/snap-logo";
import { Switch } from "@/components/switch";
import { AppText, Display, Eyebrow, Mono } from "@/components/text";
import { DIFFICULTY_OPTIONS } from "@/lib/set-alarm";
import { setAccent, setTimeOfDay, useThemeState } from "@/theme/theme-store";
import type { TimeOfDay } from "@/theme/sky";
import { colors, type AccentName } from "@/theme/colors";
import { ROAST_OPTIONS, setSetting, useSettings } from "@/state/settings";

const SKY_OPTIONS: { value: TimeOfDay; label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "night", label: "Night" },
  { value: "day", label: "Day" },
];
const ACCENTS = Object.keys(colors.accents) as AccentName[];

const styles = StyleSheet.create((theme) => ({
  // Themed hairline divider between the Sky and Accent sub-sections.
  divider: { padding: 16, borderBottomWidth: 0.5, borderColor: theme.hairline },
}));

export default function SettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { timeOfDay, accent } = useThemeState();
  const settings = useSettings();
  const difficultyLabel =
    DIFFICULTY_OPTIONS.find((o) => o.value === settings.difficulty)?.label ??
    "One snap";

  return (
    <SkyBackground>
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={{
          paddingTop: Math.max(insets.top + 22, 48),
          paddingHorizontal: 18,
          paddingBottom: 150,
        }}
      >
        <View style={{ marginBottom: 18 }}>
          <Eyebrow>Make it yours</Eyebrow>
          <Display size={38} style={{ marginTop: 2, lineHeight: 38 }}>
            Settings
          </Display>
        </View>

        <Card
          style={{
            padding: 18,
            flexDirection: "row",
            alignItems: "center",
            gap: 16,
            marginBottom: 22,
          }}
        >
          <View
            style={{
              width: 64,
              height: 64,
              borderRadius: 15,
              borderCurve: "continuous",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#fdf6ea",
              boxShadow: "0 8px 22px -8px rgba(248,110,66,0.5)",
            }}
          >
            <SnapLogo size={46} />
          </View>
          <View>
            <View style={{ flexDirection: "row" }}>
              <Display size={24}>Snap</Display>
              <Display size={24} tone="accent">
                Wake
              </Display>
            </View>
            <AppText size={13.5} tone="dim" style={{ marginTop: 2 }}>
              Wake up. Prove it.
            </AppText>
          </View>
        </Card>

        <SettingsGroup title="Personality">
          <View style={{ padding: 16 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                marginBottom: 12,
              }}
            >
              <SettingChip icon="sparkles" />
              <AppText size={15.5} weight="medium">
                How mean should I be?
              </AppText>
            </View>
            <Segmented
              options={ROAST_OPTIONS}
              value={settings.roast}
              onChange={(v) => setSetting("roast", v)}
            />
          </View>
        </SettingsGroup>

        <SettingsGroup title="Appearance">
          <View style={styles.divider}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                marginBottom: 12,
              }}
            >
              <SettingChip icon="sun.max.fill" />
              <AppText size={15.5} weight="medium">
                Sky
              </AppText>
            </View>
            <Segmented
              options={SKY_OPTIONS}
              value={timeOfDay}
              onChange={setTimeOfDay}
            />
          </View>
          <View style={{ padding: 16 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                marginBottom: 12,
              }}
            >
              <SettingChip icon="paintpalette.fill" />
              <AppText size={15.5} weight="medium">
                Accent
              </AppText>
            </View>
            <View style={{ flexDirection: "row", gap: 12 }}>
              {ACCENTS.map((name) => (
                <Pressable
                  key={name}
                  onPress={() => setAccent(name)}
                  scale={0.85}
                >
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 999,
                      backgroundColor: colors.accents[name].swatch,
                      borderWidth: 2.5,
                      borderColor: accent === name ? "#ffffff" : "transparent",
                    }}
                  />
                </Pressable>
              ))}
            </View>
          </View>
        </SettingsGroup>

        <SettingsGroup title="Wake-up">
          <SettingsRow
            icon="target"
            label="Default difficulty"
            detail={difficultyLabel}
          />
          <SettingsRow icon="speaker.wave.3.fill" label="Escalate volume">
            <Switch
              value={settings.escalate}
              onValueChange={(v) => setSetting("escalate", v)}
            />
          </SettingsRow>
          <SettingsRow icon="waveform" label="Vibrate" last>
            <Switch
              value={settings.vibrate}
              onValueChange={(v) => setSetting("vibrate", v)}
            />
          </SettingsRow>
        </SettingsGroup>

        <SettingsGroup title="Sound">
          <SettingsRow
            icon="music.note"
            label="Alarm tone"
            detail="Sunrise Chimes"
          />
          <SettingsRow icon="timer" label="Ramp up over" detail="30 sec" last />
        </SettingsGroup>

        <SettingsGroup title="Motion & Privacy">
          <SettingsRow icon="slider.horizontal.3" label="Reduce motion">
            <Switch
              value={settings.reduceMotion}
              onValueChange={(v) => setSetting("reduceMotion", v)}
            />
          </SettingsRow>
          <SettingsRow
            icon="lock.shield.fill"
            label="Photos stay on device"
            detail="always"
            last
          />
        </SettingsGroup>

        <SettingsGroup title="About">
          <Pressable onPress={() => router.push("/onboarding")}>
            <SettingsRow icon="sparkles" label="Replay intro" detail="" last />
          </Pressable>
        </SettingsGroup>

        <Mono
          size={12}
          tone="faint"
          style={{ textAlign: "center", marginTop: 4 }}
        >
          SnapWake v1.0 · made for people who lie to themselves at 6am
        </Mono>
      </ScrollView>
    </SkyBackground>
  );
}
