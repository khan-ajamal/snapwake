import { Button } from "@/components/button";
import { Icon } from "@/components/icon";
import { Pressable } from "@/components/pressable";
import { SkyBackground } from "@/components/sky-background";
import { SnapLogo } from "@/components/snap-logo";
import { SymbolIcon } from "@/components/symbol";
import { AppText, Display, Eyebrow } from "@/components/text";
import { SW_ITEMS } from "@/data/items";
import {
  ONBOARD_FINISH_ROUTE,
  ONBOARD_PANELS,
  type OnboardArt,
} from "@/data/onboarding";
import { EASE } from "@/theme/motion";
import { setForcedSky } from "@/theme/theme-store";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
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
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet } from "react-native-unistyles";

const PHOTO = { print: "#2e2620", icon: "#e8dccb" };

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
    transform: [{ scale: interpolate(p.value, [0, 1], [0.7, 1.5]) }],
    opacity: interpolate(p.value, [0, 0.8, 1], [0.6, 0, 0]),
  }));

  return <Animated.View pointerEvents="none" style={[styles.ring, style]} />;
}

function Art({ art, itemIdx }: { art: OnboardArt; itemIdx: number }) {
  const drift = useSharedValue(0);

  useEffect(() => {
    drift.value = withRepeat(
      withTiming(1, { duration: 4000, easing: EASE.inOut }),
      -1,
      true,
    );
  }, [drift]);

  const driftStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(drift.value, [0, 1], [0, -8]) }],
  }));

  if (art === "brand") {
    return (
      <View style={styles.art}>
        <PulseRing delay={0} />
        <PulseRing delay={500} />
        <PulseRing delay={1000} />
        <Animated.View style={driftStyle}>
          <SnapLogo size={150} />
        </Animated.View>
      </View>
    );
  }

  if (art === "snap") {
    const item = SW_ITEMS[itemIdx % SW_ITEMS.length];

    return (
      <View style={styles.art}>
        <View style={styles.photo}>
          <Icon name={item.icon as never} size={74} color={PHOTO.icon} />
          <View
            style={[
              styles.corner,
              { top: 12, left: 12, borderTopWidth: 2.5, borderLeftWidth: 2.5 },
            ]}
          />
          <View
            style={[
              styles.corner,
              {
                top: 12,
                right: 12,
                borderTopWidth: 2.5,
                borderRightWidth: 2.5,
              },
            ]}
          />
          <View
            style={[
              styles.corner,
              {
                bottom: 12,
                left: 12,
                borderBottomWidth: 2.5,
                borderLeftWidth: 2.5,
              },
            ]}
          />
          <View
            style={[
              styles.corner,
              {
                right: 12,
                bottom: 12,
                borderRightWidth: 2.5,
                borderBottomWidth: 2.5,
              },
            ]}
          />
        </View>
      </View>
    );
  }

  if (art === "hunt") {
    return (
      <View style={[styles.art, styles.huntGrid]}>
        {SW_ITEMS.slice(0, 6).map((it, k) => {
          const active = k === itemIdx % 6;

          return (
            <View
              key={it.icon}
              style={[styles.tile, active && styles.tileActive]}
            >
              <Icon
                name={it.icon as never}
                size={38}
                color={active ? "#ff9e70" : "#b79787"}
              />
            </View>
          );
        })}
      </View>
    );
  }

  return (
    <View style={styles.art}>
      <View>
        <Display size={56} tone="faint">
          snooze
        </Display>
        <View style={styles.strike} pointerEvents="none" />
      </View>
    </View>
  );
}

export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [i, setI] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);

  useEffect(() => {
    setForcedSky("night");
    return () => setForcedSky(null);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setItemIdx((x) => x + 1), 1100);
    return () => clearInterval(id);
  }, []);

  const panel = ONBOARD_PANELS[i];
  const last = i === ONBOARD_PANELS.length - 1;
  const skip = () => router.back();
  const finish = () => router.replace(ONBOARD_FINISH_ROUTE);

  return (
    <SkyBackground>
      <View
        style={{
          flex: 1,
          paddingTop: insets.top + 48,
          paddingHorizontal: 30,
          paddingBottom: insets.bottom + 24,
        }}
      >
        <Animated.View
          key={i}
          entering={FadeIn.duration(400)}
          style={{ flex: 1 }}
        >
          <Animated.View
            entering={FadeInDown.duration(500)}
            style={{ marginBottom: 18 }}
          >
            <Art art={panel.art} itemIdx={itemIdx} />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(60).duration(500)}>
            <Eyebrow>{panel.eyebrow}</Eyebrow>
            <Display size={44} style={{ marginTop: 6, lineHeight: 46 }}>
              {panel.title}
            </Display>
            <AppText
              size={18}
              tone="dim"
              style={{ marginTop: 16, lineHeight: 26, maxWidth: 330 }}
            >
              {panel.body}
            </AppText>
          </Animated.View>
        </Animated.View>

        <View
          style={{
            flexDirection: "row",
            gap: 7,
            justifyContent: "center",
            marginBottom: 22,
          }}
        >
          {ONBOARD_PANELS.map((_, k) => (
            <Pressable key={k} onPress={() => setI(k)}>
              <View style={[styles.dot, k === i && styles.dotActive]} />
            </Pressable>
          ))}
        </View>

        <Button
          label={last ? "Set my first alarm" : "Next"}
          variant="coral"
          height={60}
          onPress={() => (last ? finish() : setI(i + 1))}
          icon={<SymbolIcon name="arrow.right" size={20} tone="onAccent" />}
          iconPosition="trailing"
        />

        <View style={styles.skipSlot}>
          {!last ? (
            <Pressable onPress={skip}>
              <AppText
                size={14.5}
                weight="semibold"
                tone="faint"
                style={{ textAlign: "center" }}
              >
                Skip
              </AppText>
            </Pressable>
          ) : null}
        </View>
      </View>
    </SkyBackground>
  );
}

const styles = StyleSheet.create((theme) => ({
  art: { height: 220, alignItems: "center", justifyContent: "center" },
  ring: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.18)",
  },
  photo: {
    width: 150,
    height: 150,
    borderRadius: 28,
    borderCurve: "continuous",
    backgroundColor: PHOTO.print,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 20px 50px -16px rgba(0,0,0,0.6)",
  },
  corner: {
    position: "absolute",
    width: 22,
    height: 22,
    borderColor: theme.accentBright,
  },
  huntGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 14,
    paddingHorizontal: 20,
  },
  tile: {
    width: 84,
    height: 84,
    borderRadius: 18,
    borderCurve: "continuous",
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 0.5,
    borderColor: theme.hairline,
    alignItems: "center",
    justifyContent: "center",
  },
  tileActive: { transform: [{ scale: 1.08 }] },
  strike: {
    position: "absolute",
    top: "50%",
    left: -10,
    right: -10,
    height: 5,
    borderRadius: 9,
    backgroundColor: theme.accent,
    transform: [{ rotate: "-6deg" }],
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 9,
    backgroundColor: theme.hairline,
  },
  dotActive: { width: 26, backgroundColor: theme.accent },
  skipSlot: { height: 32, justifyContent: "center", marginTop: 14 },
}));
