// ring-screen.tsx - the alarm RINGING view (wake-up loop, stage 1).
// Dawn sky, giant clock, pulsing rings, shaking bell, rotating roast, and a
// static snooze button that only roasts you.

import { useEffect, useState } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  FadeIn,
  FadeInDown,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { StyleSheet, withUnistyles } from "react-native-unistyles";
import { Button } from "@/components/button";
import { Pressable } from "@/components/pressable";
import { RadialGlow } from "@/components/radial-glow";
import { SymbolIcon } from "@/components/symbol";
import { AppText, ClockNum, Display, Eyebrow, Mono } from "@/components/text";
import { SW_COPY, pick, type RoastLevel } from "@/copy/roasts";
import type { Alarm } from "@/lib/alarm";
import { formatRingDate, ringClock, snoozeLabel } from "@/lib/ring";
import { colors } from "@/theme/colors";
import { EASE } from "@/theme/motion";

// Soft sunrise bloom: a gentle sun-mid core fading through the muted horizon glow.
const HorizonGlow = withUnistyles(RadialGlow, (theme) => {
  const s = colors.accents[theme.accentName].sunrise;
  return {
    stops: [
      { offset: 0, color: s.sunMid, opacity: 0.22 },
      { offset: 0.5, color: s.horizonGlow, opacity: 0.32 },
    ],
  };
});

function PulseRing({ delay }: { delay: number }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, { duration: 2600, easing: EASE.out }),
        -1,
        false,
      ),
    );
  }, [delay, p]);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(p.value, [0, 1], [0.7, 2.4]) }],
    opacity: interpolate(p.value, [0, 0.8, 1], [0.7, 0, 0]),
  }));

  return <Animated.View pointerEvents="none" style={[styles.ring, style]} />;
}

export interface RingScreenProps {
  alarm: Alarm;
  roast: RoastLevel;
  onSnap: () => void;
}

export function RingScreen({ alarm, roast, onSnap }: RingScreenProps) {
  const insets = useSafeAreaInsets();
  const [now] = useState(() => new Date());
  const [roastIdx, setRoastIdx] = useState(0);
  const [taps, setTaps] = useState(0);
  const [snoozeMsg, setSnoozeMsg] = useState("");

  useEffect(() => {
    const id = setInterval(() => setRoastIdx((i) => i + 1), 3200);
    return () => clearInterval(id);
  }, []);

  const roastLine = pick(SW_COPY.ring[roast], roastIdx);

  const tapSnooze = () => {
    const n = taps + 1;
    setTaps(n);
    setSnoozeMsg(pick(SW_COPY.snooze[roast], n - 1));
  };

  // Self-running loops: start them in an effect (useDerivedValue doesn't reliably
  // kick off a withRepeat in reanimated 4).
  const bell = useSharedValue(0);
  const drift = useSharedValue(0);
  useEffect(() => {
    bell.value = withRepeat(
      withTiming(1, { duration: 860, easing: EASE.inOut }),
      -1,
      true,
    );
    drift.value = withRepeat(
      withTiming(1, { duration: 5000, easing: EASE.inOut }),
      -1,
      true,
    );
  }, [bell, drift]);
  const bellStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${interpolate(bell.value, [0, 1], [-13, 13])}deg` }],
  }));
  const driftStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(drift.value, [0, 1], [0, -6]) }],
  }));

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        paddingTop: insets.top + 24,
        paddingHorizontal: 26,
        paddingBottom: insets.bottom + 24,
      }}
    >
      <Animated.View pointerEvents="none" style={[styles.horizon, driftStyle]}>
        <HorizonGlow size={560} />
      </Animated.View>

      <Animated.View
        entering={FadeIn.duration(600)}
        style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
      >
        <Eyebrow tone="faint">ALARM</Eyebrow>
        <View style={styles.dot} />
        <Eyebrow tone="accentBright">{alarm.label}</Eyebrow>
      </Animated.View>

      <View
        style={{
          flex: 1,
          alignSelf: "stretch",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <PulseRing delay={0} />
        <PulseRing delay={600} />
        <PulseRing delay={1200} />

        <Animated.View style={[styles.bellAnchor, bellStyle]}>
          <SymbolIcon name="bell.fill" size={40} tone="accentBright" />
        </Animated.View>

        <ClockNum size={132} style={{ lineHeight: 140 }}>
          {ringClock(alarm)}
        </ClockNum>
        <Mono
          size={15}
          tone="dim"
          style={{
            letterSpacing: 4.5,
            marginTop: 8,
            textTransform: "uppercase",
          }}
        >
          {alarm.meridiem} - {formatRingDate(now)}
        </Mono>

        <View style={styles.roastSlot}>
          <Animated.View key={roastIdx} entering={FadeInDown.duration(600)}>
            <Display
              size={25}
              numberOfLines={2}
              style={{ textAlign: "center", maxWidth: 310, lineHeight: 29 }}
            >
              {roastLine}
            </Display>
          </Animated.View>
        </View>
      </View>

      <View style={{ alignSelf: "stretch", alignItems: "center", gap: 6 }}>
        {snoozeMsg ? (
          <Animated.View key={snoozeMsg} entering={FadeIn.duration(400)}>
            <Mono
              size={12.5}
              tone="accentBright"
              style={{ marginBottom: 6, textAlign: "center" }}
            >
              {`"${snoozeMsg}"`}
            </Mono>
          </Animated.View>
        ) : null}

        <Button
          label="Snap to dismiss"
          variant="coral"
          height={64}
          onPress={onSnap}
          icon={<SymbolIcon name="camera.fill" size={22} tone="onAccent" />}
          style={{ alignSelf: "stretch" }}
        />

        <Pressable onPress={tapSnooze} scale={0.94} style={{ marginTop: 4 }}>
          <View style={styles.snooze}>
            <AppText size={15} weight="semibold" tone="faint">
              {snoozeLabel(taps)}
            </AppText>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  horizon: { position: "absolute", bottom: -300, alignSelf: "center" },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: theme.faint },
  ring: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: 280,
    height: 280,
    marginTop: -140,
    marginLeft: -140,
    borderRadius: 140,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.16)",
  },
  bellAnchor: {
    width: 56,
    height: 58,
    marginBottom: 18,
    alignItems: "center",
    justifyContent: "flex-start",
    transformOrigin: "50% 4px",
  },
  roastSlot: {
    height: 66,
    marginTop: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  snooze: {
    paddingVertical: 11,
    paddingHorizontal: 22,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "rgba(255,255,255,0.2)",
  },
}));
