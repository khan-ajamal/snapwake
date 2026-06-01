import { useCallback, useState } from "react";
import { ScrollView, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, withUnistyles } from "react-native-unistyles";
import { Card } from "@/components/card";
import { DayDots } from "@/components/day-dots";
import { Pressable } from "@/components/pressable";
import { RadialGlow } from "@/components/radial-glow";
import { SkyBackground } from "@/components/sky-background";
import { SymbolIcon } from "@/components/symbol";
import { Switch } from "@/components/switch";
import { AppText, ClockNum, Display, Eyebrow, Mono } from "@/components/text";
import { fmtCountdown, nextAlarm, timeToNext } from "@/lib/alarm";
import { formatRingsIn, greeting } from "@/lib/home";
import { actions, useAlarms } from "@/state/alarms";

// The hero-card glow colour follows the accent via withUnistyles.
const HeroGlow = withUnistyles(RadialGlow, (theme) => ({
  stops: [{ offset: 0, color: theme.glow }],
}));

const styles = StyleSheet.create((theme) => ({
  addButton: {
    width: 46,
    height: 46,
    borderRadius: 999,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    backgroundColor: theme.accent,
    boxShadow: `0 8px 22px -8px ${theme.glow}`,
  },
  previewPill: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 6,
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: theme.accent,
  },
}));

export default function AlarmsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const alarms = useAlarms();

  // Recompute the countdown every second from a `now` state (keeps render pure);
  // only ticks while the Alarms tab is focused.
  const [now, setNow] = useState(() => new Date());
  useFocusEffect(
    useCallback(() => {
      setNow(new Date());
      const id = setInterval(() => setNow(new Date()), 1000);
      return () => clearInterval(id);
    }, []),
  );

  const next = nextAlarm(alarms, now);
  const cd = next ? fmtCountdown(timeToNext(next, now)) : null;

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
        <View
          style={{
            flexDirection: "row",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: 18,
          }}
        >
          <View>
            <Eyebrow>{greeting(now)}</Eyebrow>
            <Display size={38} style={{ marginTop: 2, lineHeight: 38 }}>
              Alarms
            </Display>
          </View>
          <Pressable onPress={() => router.push("/set-alarm")} scale={0.88}>
            <View style={styles.addButton}>
              <SymbolIcon name="plus" size={24} weight="bold" tone="onAccent" />
            </View>
          </Pressable>
        </View>

        {next && cd ? (
          <Card style={{ padding: 22, marginBottom: 22, overflow: "hidden" }}>
            <HeroGlow
              size={160}
              style={{
                position: "absolute",
                top: -40,
                right: -30,
                opacity: 0.7,
              }}
            />
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <SymbolIcon name="bell.fill" size={15} tone="accent" />
              <Eyebrow tone="accent">Next · {next.label}</Eyebrow>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "baseline",
                gap: 6,
                marginTop: 10,
              }}
            >
              <ClockNum size={58} style={{ lineHeight: 58 }}>
                {next.h}:{String(next.m).padStart(2, "0")}
              </ClockNum>
              <Mono size={16}>{next.meridiem}</Mono>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 14,
              }}
            >
              <AppText size={14} tone="dim">
                rings in{" "}
                <AppText size={14} weight="bold" tone="text">
                  {formatRingsIn(cd)}
                </AppText>
              </AppText>
              <Pressable onPress={() => router.push("/wake")} scale={0.92}>
                <View style={styles.previewPill}>
                  <SymbolIcon name="bolt.fill" size={15} tone="onAccent" />
                  <AppText size={14.5} weight="semibold" tone="onAccent">
                    Preview
                  </AppText>
                </View>
              </Pressable>
            </View>
          </Card>
        ) : (
          <Card style={{ padding: 24, marginBottom: 22, alignItems: "center" }}>
            <Display size={20}>No alarms set</Display>
            <AppText size={14} tone="dim" style={{ marginTop: 4 }}>
              Living dangerously, I see.
            </AppText>
          </Card>
        )}

        <View style={{ gap: 12 }}>
          {alarms.map((a) => (
            <Pressable
              key={a.id}
              onPress={() =>
                router.push({
                  pathname: "/set-alarm",
                  params: { id: String(a.id) },
                })
              }
              scale={0.985}
            >
              <Card
                style={{
                  padding: 16,
                  paddingHorizontal: 18,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 14,
                  opacity: a.on ? 1 : 0.5,
                }}
              >
                <View style={{ flex: 1 }}>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "baseline",
                      gap: 5,
                    }}
                  >
                    <ClockNum size={34}>
                      {a.h}:{String(a.m).padStart(2, "0")}
                    </ClockNum>
                    <Mono size={13}>{a.meridiem}</Mono>
                  </View>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 8,
                      marginTop: 4,
                    }}
                  >
                    <AppText size={14} tone="dim">
                      {a.label}
                    </AppText>
                    <DayDots days={a.days} />
                  </View>
                </View>
                <Switch
                  value={a.on}
                  onValueChange={() => actions.toggle(a.id)}
                />
              </Card>
            </Pressable>
          ))}
        </View>

        <Mono
          size={12.5}
          tone="faint"
          style={{ textAlign: "center", marginTop: 26 }}
        >
          SNAPWAKE · proof-of-wake since 2026
        </Mono>
      </ScrollView>
    </SkyBackground>
  );
}
