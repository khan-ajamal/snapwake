import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import { StyleSheet, withUnistyles } from "react-native-unistyles";
import { Card } from "@/components/card";
import { Icon } from "@/components/icon";
import { RadialGlow } from "@/components/radial-glow";
import { SkyBackground } from "@/components/sky-background";
import { SymbolIcon } from "@/components/symbol";
import { AppText, ClockNum, Display, Eyebrow, Mono } from "@/components/text";
import { SW_ITEMS } from "@/data/items";
import {
  buildProofCalendar,
  recentProofs,
  STAT_TILES,
  type ProofLevel,
} from "@/lib/stats";
import { useStreak } from "@/state/streak";

const PHOTO = {
  paper: "#faf8f4",
  print: "#2e2620",
  icon: "#e8dccb",
  caption: "#444",
};

const StreakGlow = withUnistyles(RadialGlow, (theme) => ({
  stops: [{ offset: 0, color: theme.glow }],
}));

const styles = StyleSheet.create((theme) => ({
  cell: (level: ProofLevel) => ({
    flex: 1,
    aspectRatio: 1,
    borderRadius: 7,
    backgroundColor:
      level === 1 ? theme.accent : level === 0.5 ? theme.glow : theme.hairline,
    opacity: level === 0 ? 0.85 : 1,
  }),
  swatch: (level: ProofLevel) => ({
    width: 12,
    height: 12,
    borderRadius: 3,
    backgroundColor:
      level === 1 ? theme.accent : level === 0.5 ? theme.glow : theme.hairline,
  }),
}));

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

export default function StreakScreen() {
  const insets = useSafeAreaInsets();
  const streak = useStreak();
  const [now] = useState(() => new Date());

  const weeks = chunk(buildProofCalendar(streak, now), 7);
  const proofs = chunk(recentProofs(SW_ITEMS, now), 3);

  return (
    <SkyBackground>
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={{
          paddingTop: Math.max(insets.top + 22, 48),
          paddingHorizontal: 18,
          paddingBottom: 150,
          gap: 16,
        }}
      >
        <Animated.View entering={FadeIn.duration(500)}>
          <Eyebrow>You vs. the bed</Eyebrow>
          <Display size={38} style={{ marginTop: 2, lineHeight: 38 }}>
            Streak
          </Display>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(700)}>
          <Card
            style={{
              padding: 24,
              flexDirection: "row",
              alignItems: "center",
              gap: 18,
              overflow: "hidden",
            }}
          >
            <StreakGlow
              size={260}
              style={{
                position: "absolute",
                top: -60,
                right: -40,
                opacity: 0.6,
              }}
            />
            <SymbolIcon name="flame.fill" size={58} tone="accentBright" />
            <View>
              <ClockNum size={64} style={{ lineHeight: 60 }}>
                {streak}
              </ClockNum>
              <AppText size={15} tone="dim" style={{ marginTop: 4 }}>
                mornings conquered in a row
              </AppText>
            </View>
          </Card>
        </Animated.View>

        <View style={{ gap: 12 }}>
          {chunk(STAT_TILES, 2).map((row, r) => (
            <View key={r} style={{ flexDirection: "row", gap: 12 }}>
              {row.map((t, i) => (
                <Animated.View
                  key={t.label}
                  entering={FadeInDown.delay((r * 2 + i) * 50).duration(600)}
                  style={{ flex: 1 }}
                >
                  <Card style={{ padding: 16, paddingHorizontal: 18 }}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "baseline",
                        gap: 5,
                      }}
                    >
                      <ClockNum size={32}>{t.value}</ClockNum>
                      <AppText size={12.5} tone="dim">
                        {t.suffix}
                      </AppText>
                    </View>
                    <AppText size={13} tone="dim" style={{ marginTop: 2 }}>
                      {t.label}
                    </AppText>
                  </Card>
                </Animated.View>
              ))}
            </View>
          ))}
        </View>

        <Animated.View entering={FadeInDown.delay(150).duration(700)}>
          <Card style={{ padding: 18 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <AppText size={15.5} weight="bold">
                Last 5 weeks
              </AppText>
              <Mono size={11.5} tone="faint">
                proof log
              </Mono>
            </View>
            <View style={{ gap: 6 }}>
              {weeks.map((week, w) => (
                <View key={w} style={{ flexDirection: "row", gap: 6 }}>
                  {week.map((c, i) => (
                    <View key={i} style={styles.cell(c.level)} />
                  ))}
                </View>
              ))}
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                marginTop: 12,
                justifyContent: "flex-end",
              }}
            >
              <Mono size={11} tone="faint">
                missed
              </Mono>
              <View style={styles.swatch(0)} />
              <View style={styles.swatch(0.5)} />
              <View style={styles.swatch(1)} />
              <Mono size={11} tone="faint">
                nailed it
              </Mono>
            </View>
          </Card>
        </Animated.View>

        <View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
              paddingHorizontal: 4,
            }}
          >
            <AppText size={15.5} weight="bold">
              Recent proof
            </AppText>
            <Mono size={11.5} tone="faint">
              your morning evidence
            </Mono>
          </View>
          <View style={{ gap: 12 }}>
            {proofs.map((row, r) => (
              <View key={r} style={{ flexDirection: "row", gap: 12 }}>
                {row.map((p, i) => (
                  <Animated.View
                    key={`${r}-${i}`}
                    entering={FadeInDown.delay((r * 3 + i) * 40).duration(600)}
                    style={{ flex: 1 }}
                  >
                    <View
                      style={{
                        backgroundColor: PHOTO.paper,
                        borderRadius: 10,
                        padding: 6,
                        paddingBottom: 18,
                        transform: [{ rotate: `${(i % 2 ? 1 : -1) * 2}deg` }],
                        boxShadow: "0 8px 20px -8px rgba(0,0,0,0.4)",
                      }}
                    >
                      <View
                        style={{
                          aspectRatio: 1,
                          borderRadius: 5,
                          backgroundColor: PHOTO.print,
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Icon
                          name={p.item.icon as never}
                          size={42}
                          sw={1.5}
                          color={PHOTO.icon}
                        />
                      </View>
                      <Mono
                        size={9}
                        color={PHOTO.caption}
                        style={{ marginTop: 5, textAlign: "center" }}
                      >
                        {p.date.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}{" "}
                        · {p.secs}s
                      </Mono>
                    </View>
                  </Animated.View>
                ))}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SkyBackground>
  );
}
