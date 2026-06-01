// The "alarm dismissed" celebration: faded aperture, dawn bloom, confetti,
// AWAKE stamp, proof chip, streak count-up, and proof-time tile.

import { Button } from "@/components/button";
import { RadialGlow } from "@/components/radial-glow";
import { SnapLogo } from "@/components/snap-logo";
import { SymbolIcon } from "@/components/symbol";
import { AppText, ClockNum, Display, Eyebrow, Mono } from "@/components/text";
import { SW_COPY, pick, type RoastLevel } from "@/copy/roasts";
import type { ChallengeItem } from "@/data/items";
import { buildConfetti, type ConfettiBit } from "@/lib/confetti";
import { colors } from "@/theme/colors";
import { EASE } from "@/theme/motion";
import { useEffect, useState } from "react";
import { View } from "react-native";
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, withUnistyles } from "react-native-unistyles";

const CONFETTI_COLORS = [
  colors.brand.coral,
  colors.brand.coralBright,
  colors.brand.amber,
  colors.brand.iris,
  colors.brand.mint,
  colors.brand.white,
];

const Daybreak = withUnistyles(RadialGlow, (theme) => ({
  stops: [
    {
      offset: 0,
      color: colors.accents[theme.accentName].sunrise.horizonGlow,
      opacity: 0.5,
    },
  ],
}));

function ConfettiPiece({ bit }: { bit: ConfettiBit }) {
  const p = useSharedValue(0);

  useEffect(() => {
    p.value = withDelay(
      bit.delay * 1000,
      withTiming(1, { duration: bit.dur * 1000, easing: EASE.out }),
    );
  }, [bit, p]);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(p.value, [0, 1], [0, bit.tx]) },
      { translateY: interpolate(p.value, [0, 1], [0, bit.ty]) },
      { rotate: `${interpolate(p.value, [0, 1], [0, bit.rot])}deg` },
    ],
    opacity: interpolate(p.value, [0, 0.12, 1], [1, 1, 0]),
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: "absolute",
          left: `${bit.left}%`,
          top: `${bit.top}%`,
          width: bit.w,
          height: bit.round ? bit.w : bit.h,
          borderRadius: bit.round ? 999 : 2,
          backgroundColor: CONFETTI_COLORS[bit.colorIndex],
        },
        style,
      ]}
    />
  );
}

function AwakeStamp() {
  const slam = useSharedValue(0);

  useEffect(() => {
    slam.value = withDelay(
      150,
      withSequence(
        withTiming(1.08, { duration: 240, easing: EASE.out }),
        withTiming(0.96, { duration: 90, easing: EASE.inOut }),
        withTiming(1, { duration: 130, easing: EASE.spring }),
      ),
    );
  }, [slam]);

  const stampStyle = useAnimatedStyle(() => ({
    opacity: interpolate(slam.value, [0, 0.25, 1], [0, 1, 1]),
    transform: [
      {
        translateY: interpolate(slam.value, [0, 0.96, 1, 1.08], [-28, 2, 0, 4]),
      },
      {
        scale: interpolate(
          slam.value,
          [0, 0.96, 1, 1.08],
          [1.7, 0.98, 1, 0.94],
        ),
      },
      {
        rotate: `${interpolate(slam.value, [0, 0.96, 1, 1.08], [-22, -8, -7, -5])}deg`,
      },
    ],
  }));

  return (
    <Animated.View style={[styles.stamp, stampStyle]}>
      <Display size={72} heavy style={styles.stampText}>
        AWAKE
      </Display>
      <View style={styles.stampBorder} pointerEvents="none" />
    </Animated.View>
  );
}

export interface SuccessScreenProps {
  item: ChallengeItem;
  streak: number;
  proofSecs: number;
  roast: RoastLevel;
  onDone: () => void;
}

export function SuccessScreen({
  item,
  streak,
  proofSecs,
  roast,
  onDone,
}: SuccessScreenProps) {
  const insets = useSafeAreaInsets();
  const [line] = useState(() => pick(SW_COPY.success[roast]));
  const [bits] = useState(() => buildConfetti(streak * 7 + 1));
  const [count, setCount] = useState(streak - 1);
  const cleanName = item.name.replace(/^(a |an |your )/i, "");

  useEffect(() => {
    const id = setTimeout(() => setCount(streak), 900);
    return () => clearTimeout(id);
  }, [streak]);

  const spin = useSharedValue(0);
  useEffect(() => {
    spin.value = withRepeat(
      withTiming(1, { duration: 38000, easing: Easing.linear }),
      -1,
      false,
    );
  }, [spin]);

  const apertureStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${interpolate(spin.value, [0, 1], [0, 360])}deg` }],
  }));

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        paddingTop: insets.top + 40,
        paddingHorizontal: 26,
        paddingBottom: insets.bottom + 24,
      }}
    >
      <Animated.View
        pointerEvents="none"
        style={[styles.aperture, apertureStyle]}
      >
        <SnapLogo size={460} bar={false} />
      </Animated.View>

      <Animated.View
        pointerEvents="none"
        entering={FadeIn.delay(200).duration(1500)}
        style={styles.daybreak}
      >
        <Daybreak size={520} />
      </Animated.View>

      {bits.map((b) => (
        <ConfettiPiece key={b.key} bit={b} />
      ))}

      <Animated.View entering={FadeIn.duration(600)} style={{ zIndex: 7 }}>
        <Eyebrow>Alarm dismissed</Eyebrow>
      </Animated.View>

      <View style={{ zIndex: 7, marginTop: 12 }}>
        <AwakeStamp />
      </View>

      <Animated.View
        entering={FadeInDown.delay(500).duration(600)}
        style={{ zIndex: 7, marginTop: 22 }}
      >
        <Display
          size={24}
          style={{ textAlign: "center", maxWidth: 290, lineHeight: 28 }}
        >
          {line}
        </Display>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(650).duration(600)}
        style={[styles.chip, { zIndex: 7 }]}
      >
        <View style={styles.chipIcon}>
          <SymbolIcon name="checkmark.seal.fill" size={18} tone="text" />
        </View>
        <Mono size={12}>
          verified {"\u00b7"} {cleanName}
        </Mono>
        <SymbolIcon name="checkmark" size={16} color={colors.brand.mint} />
      </Animated.View>

      <View
        style={{
          zIndex: 7,
          marginTop: "auto",
          flexDirection: "row",
          gap: 12,
          alignSelf: "stretch",
        }}
      >
        <Animated.View
          entering={FadeInDown.delay(800).duration(600)}
          style={[styles.tile, { flex: 1 }]}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <SymbolIcon name="flame.fill" size={20} tone="accentBright" />
            <ClockNum key={count} size={30}>
              {count}
            </ClockNum>
          </View>
          <AppText size={12.5} tone="dim" style={{ marginTop: 2 }}>
            day streak
          </AppText>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(900).duration(600)}
          style={[styles.tile, { flex: 1 }]}
        >
          <View style={{ flexDirection: "row", alignItems: "baseline" }}>
            <ClockNum size={30}>{proofSecs}</ClockNum>
            <ClockNum size={15}>s</ClockNum>
          </View>
          <AppText size={12.5} tone="dim" style={{ marginTop: 2 }}>
            to prove it
          </AppText>
        </Animated.View>
      </View>

      <Animated.View
        entering={FadeInDown.delay(1000).duration(600)}
        style={{ zIndex: 7, alignSelf: "stretch", marginTop: 12 }}
      >
        <Button
          label="Start my day"
          variant="coral"
          height={60}
          onPress={onDone}
          iconPosition="trailing"
          icon={<SymbolIcon name="arrow.right" size={20} tone="onAccent" />}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  daybreak: { position: "absolute", bottom: -120, alignSelf: "center" },
  aperture: { position: "absolute", right: -150, bottom: -110, opacity: 0.14 },
  stamp: {
    paddingHorizontal: 18,
  },
  stampText: {
    letterSpacing: 0,
  },
  stampBorder: {
    position: "absolute",
    top: -4,
    bottom: -4,
    left: -11,
    right: -11,
    borderWidth: 3,
    borderColor: theme.accent,
    borderRadius: 16,
    borderCurve: "continuous",
    opacity: 0.85,
  },
  chip: {
    marginTop: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    paddingVertical: 8,
    paddingLeft: 9,
    paddingRight: 14,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.2)",
  },
  chipIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.16)",
  },
  tile: {
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 22,
    borderCurve: "continuous",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.18)",
  },
}));
