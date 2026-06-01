import { useState } from "react";
import { ScrollView, TextInput, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, withUnistyles } from "react-native-unistyles";
import { Card } from "@/components/card";
import { Pressable } from "@/components/pressable";
import { Segmented } from "@/components/segmented";
import { SkyBackground } from "@/components/sky-background";
import { SymbolIcon } from "@/components/symbol";
import { AppText, Display, Mono } from "@/components/text";
import { Wheel } from "@/components/wheel";
import type { Alarm } from "@/lib/alarm";
import { DIFFICULTY_OPTIONS, difficultyHint, toggleDay } from "@/lib/set-alarm";
import { actions, newAlarm, useAlarms } from "@/state/alarms";
import { fontFamily } from "@/theme/typography";

const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);
const MINUTES = Array.from({ length: 60 }, (_, i) => i);
const MERIDIEMS: Alarm["meridiem"][] = ["AM", "PM"];
const DAY_LETTERS = ["S", "M", "T", "W", "T", "F", "S"];

// TextInput text colour follows the theme via style; placeholder via withUnistyles.
const UniInput = withUnistyles(TextInput, (theme) => ({
  placeholderTextColor: theme.faint,
}));

const styles = StyleSheet.create((theme) => ({
  input: {
    flex: 1,
    paddingVertical: 15,
    fontFamily: fontFamily.ui,
    fontSize: 16,
    color: theme.text,
  },
  day: (on: boolean) => ({
    width: 38,
    height: 38,
    borderRadius: 999,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    backgroundColor: on ? theme.accent : "transparent",
    borderWidth: on ? 0 : 1.5,
    borderColor: theme.hairline,
  }),
}));

export default function SetAlarmScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const alarms = useAlarms();

  const [a, setA] = useState<Alarm>(() => {
    const existing = id ? alarms.find((x) => x.id === Number(id)) : undefined;
    return existing ? { ...existing } : newAlarm();
  });
  const set = <K extends keyof Alarm>(key: K, value: Alarm[K]) =>
    setA((p) => ({ ...p, [key]: value }));

  const save = () => {
    actions.upsert(a);
    router.back();
  };
  const remove = () => {
    actions.remove(a.id);
    router.back();
  };

  return (
    <SkyBackground>
      <ScrollView
        contentContainerStyle={{
          padding: 18,
          paddingTop: 20,
          paddingBottom: 40,
          gap: 14,
        }}
        style={{ flex: 1, backgroundColor: "transparent" }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 4,
          }}
        >
          <Pressable onPress={() => router.back()}>
            <AppText size={16} weight="semibold" tone="dim">
              Cancel
            </AppText>
          </Pressable>
          <Display size={18}>{a.isNew ? "New alarm" : "Edit alarm"}</Display>
          <Pressable onPress={save}>
            <AppText size={16} weight="bold" tone="accent">
              Save
            </AppText>
          </Pressable>
        </View>

        <Card
          style={{
            paddingVertical: 6,
            paddingHorizontal: 14,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
          }}
        >
          <Wheel
            items={HOURS}
            value={a.h}
            onChange={(v) => set("h", v)}
            width={68}
          />
          <Display size={34} tone="faint" style={{ marginBottom: 4 }}>
            :
          </Display>
          <Wheel
            items={MINUTES}
            value={a.m}
            onChange={(v) => set("m", v)}
            width={72}
            fmt={(x) => String(x).padStart(2, "0")}
          />
          <Wheel
            items={MERIDIEMS}
            value={a.meridiem}
            onChange={(v) => set("meridiem", v)}
            width={66}
          />
        </Card>

        <Card
          style={{
            paddingHorizontal: 16,
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
          }}
        >
          <SymbolIcon name="bell.fill" size={18} tone="dim" />
          <UniInput
            value={a.label}
            onChangeText={(t) => set("label", t)}
            placeholder="Label"
            style={styles.input}
          />
        </Card>

        <Card style={{ padding: 16 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              marginBottom: 12,
            }}
          >
            <SymbolIcon name="repeat" size={18} tone="dim" />
            <AppText size={15.5} weight="semibold">
              Repeat
            </AppText>
          </View>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            {DAY_LETTERS.map((letter, i) => {
              const on = a.days.includes(i);
              return (
                <Pressable
                  key={i}
                  onPress={() => set("days", toggleDay(a.days, i))}
                  scale={0.86}
                >
                  <View style={styles.day(on)}>
                    <AppText
                      size={14.5}
                      weight="bold"
                      tone={on ? "onAccent" : "dim"}
                    >
                      {letter}
                    </AppText>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </Card>

        <Card style={{ padding: 16 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              marginBottom: 12,
            }}
          >
            <SymbolIcon name="target" size={18} tone="dim" />
            <AppText size={15.5} weight="semibold">
              Proof of wake
            </AppText>
          </View>
          <Segmented
            options={DIFFICULTY_OPTIONS}
            value={a.difficulty}
            onChange={(v) => set("difficulty", v)}
          />
          <Mono size={12.5} tone="faint" style={{ marginTop: 10 }}>
            {difficultyHint(a.difficulty)}
          </Mono>
        </Card>

        <Card
          style={{
            padding: 16,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <SymbolIcon name="moon.fill" size={18} tone="dim" />
            <AppText size={15.5} weight="semibold">
              Snooze
            </AppText>
          </View>
          <Mono size={13} tone="faint">
            not on our watch
          </Mono>
        </Card>

        {!a.isNew && (
          <Pressable onPress={remove}>
            <Card
              style={{
                padding: 16,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <SymbolIcon name="trash" size={18} tone="accent" />
              <AppText size={16} weight="semibold" tone="accent">
                Delete alarm
              </AppText>
            </Card>
          </Pressable>
        )}
      </ScrollView>
    </SkyBackground>
  );
}
