// sky-background.tsx — the time-of-day atmosphere behind every screen.
// The big gradient is a native mesh (expo-mesh-gradient); localized glows
// (cool moon at night, warm sun by day, horizon pool at dawn) use RadialGlow.
//
// Theme reaches the native/leaf pieces through `withUnistyles` (theme → props),
// so SkyBackground itself never subscribes to the theme and never re-renders a
// screen on a sky/accent change — only the wrapped mesh + active celestial
// layer update.

import { MeshGradientView } from "expo-mesh-gradient";
import type { PropsWithChildren } from "react";
import { StyleSheet, View } from "react-native";
import { withUnistyles } from "react-native-unistyles";
import { celestial } from "../theme/celestial";
import { colors, type AccentName, type SkyName } from "../theme/colors";
import { RadialGlow } from "./radial-glow";

interface Mesh {
  columns: number;
  rows: number;
  points: number[][];
  colors: string[];
}

function meshFor(sky: SkyName, accent: AccentName): Mesh {
  if (sky === "dawn") {
    const g = colors.accents[accent].sunrise.skyGradient;
    const points: number[][] = [];
    const cols: string[] = [];
    g.colors.forEach((c, i) => {
      const y = g.locations[i];
      points.push([0, y], [1, y]);
      cols.push(c, c);
    });
    return { columns: 2, rows: g.colors.length, points, colors: cols };
  }
  if (sky === "day") {
    const s = colors.skies.day;
    return {
      columns: 2,
      rows: 2,
      points: [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ],
      colors: [
        s.backgroundGradient.colors[0],
        s.glowA,
        s.backgroundGradient.colors[1],
        s.bg2,
      ],
    };
  }
  const s = colors.skies.night;
  return {
    columns: 2,
    rows: 2,
    points: [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ],
    // top-left base, top-right cool glow, bottom-left cool glow, bottom base
    colors: [
      s.backgroundGradient.colors[0],
      s.glowA,
      s.glowB,
      s.backgroundGradient.colors[1],
    ],
  };
}

const NIGHT_STARS = [
  { x: 8, y: 15, size: 1.8, opacity: 0.72 },
  { x: 20, y: 9, size: 2.2, opacity: 0.86 },
  { x: 36, y: 14, size: 1.4, opacity: 0.28 },
  { x: 44, y: 22, size: 2.4, opacity: 0.24 },
  { x: 64, y: 23, size: 2.6, opacity: 0.34 },
  { x: 79, y: 11, size: 1.4, opacity: 0.2 },
  { x: 88, y: 15, size: 2, opacity: 0.28 },
  { x: 96, y: 26, size: 1.8, opacity: 0.32 },
  { x: 3, y: 31, size: 2.2, opacity: 0.8 },
  { x: 24, y: 35, size: 1.6, opacity: 0.22 },
  { x: 42, y: 31, size: 1.4, opacity: 0.34 },
  { x: 63, y: 34, size: 2.4, opacity: 0.74 },
  { x: 86, y: 33, size: 1.6, opacity: 0.42 },
  { x: 1, y: 45, size: 1.5, opacity: 0.44 },
  { x: 12, y: 50, size: 1.8, opacity: 0.76 },
  { x: 24, y: 50, size: 2.4, opacity: 0.54 },
  { x: 53, y: 55, size: 1.6, opacity: 0.3 },
  { x: 76, y: 56, size: 2.8, opacity: 0.8 },
  { x: 91, y: 58, size: 1.8, opacity: 0.44 },
  { x: 10, y: 63, size: 2.4, opacity: 0.72 },
  { x: 34, y: 65, size: 1.6, opacity: 0.2 },
  { x: 43, y: 69, size: 1.8, opacity: 0.3 },
  { x: 58, y: 70, size: 1.6, opacity: 0.34 },
  { x: 72, y: 66, size: 1.4, opacity: 0.28 },
  { x: 94, y: 68, size: 1.8, opacity: 0.34 },
  { x: 6, y: 73, size: 1.8, opacity: 0.46 },
  { x: 19, y: 78, size: 1.4, opacity: 0.3 },
  { x: 32, y: 75, size: 1.8, opacity: 0.24 },
  { x: 55, y: 78, size: 1.5, opacity: 0.3 },
  { x: 69, y: 76, size: 2, opacity: 0.42 },
  { x: 88, y: 80, size: 1.5, opacity: 0.28 },
  { x: 14, y: 86, size: 1.6, opacity: 0.3 },
  { x: 27, y: 88, size: 1.8, opacity: 0.22 },
  { x: 39, y: 86, size: 1.4, opacity: 0.24 },
  { x: 63, y: 89, size: 1.8, opacity: 0.32 },
  { x: 74, y: 87, size: 1.5, opacity: 0.24 },
  { x: 98, y: 84, size: 1.4, opacity: 0.26 },
  { x: 7, y: 93, size: 1.4, opacity: 0.22 },
  { x: 49, y: 95, size: 1.4, opacity: 0.24 },
  { x: 83, y: 94, size: 1.8, opacity: 0.3 },
];

const UniMesh = withUnistyles(MeshGradientView, (theme) =>
  meshFor(theme.sky, theme.accentName),
);

function NightCelestial({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <>
      <RadialGlow
        size={300}
        stops={[
          {
            offset: 0,
            color: celestial.night.glow.color,
            opacity: celestial.night.glow.opacity,
          },
        ]}
        style={[styles.glow, { top: -84, right: -30 }]}
      />
      <RadialGlow
        size={60}
        stops={[
          { offset: 0, color: celestial.night.moon[0] },
          { offset: 0.68, color: celestial.night.moon[1] },
        ]}
        style={[styles.moon, { top: 64, right: 80 }]}
      />
      <View
        testID="night-moon"
        pointerEvents="none"
        style={[styles.moonHitbox, { top: 64, right: 80 }]}
      />
      {NIGHT_STARS.map((star) => (
        <View
          key={`${star.x}-${star.y}`}
          testID="night-star"
          pointerEvents="none"
          style={[
            styles.star,
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            },
          ]}
        />
      ))}
    </>
  );
}

function DayCelestial({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <>
      <RadialGlow
        size={340}
        stops={[
          {
            offset: 0,
            color: colors.skies.day.glowA,
            opacity: celestial.day.glowOpacity,
          },
        ]}
        style={[styles.glow, { top: -96, right: -40 }]}
      />
      <RadialGlow
        size={52}
        stops={[
          { offset: 0, color: celestial.day.sun[0] },
          { offset: 0.72, color: celestial.day.sun[1] },
        ]}
        style={[styles.sun, { top: 60, right: 78 }]}
      />
    </>
  );
}

function DawnCelestial({ active, color }: { active: boolean; color: string }) {
  if (!active) return null;
  return (
    <RadialGlow
      size={460}
      stops={[{ offset: 0, color }]}
      style={[styles.glow, { bottom: -160, alignSelf: "center" }]}
    />
  );
}

const NightLayer = withUnistyles(NightCelestial, (theme) => ({
  active: theme.sky === "night",
}));
const DayLayer = withUnistyles(DayCelestial, (theme) => ({
  active: theme.sky === "day",
}));
const DawnLayer = withUnistyles(DawnCelestial, (theme) => ({
  active: theme.sky === "dawn",
  color: colors.accents[theme.accentName].sunrise.horizonGlow,
}));

export function SkyBackground({ children }: PropsWithChildren) {
  return (
    <View style={styles.root}>
      <UniMesh style={StyleSheet.absoluteFill} smoothsColors />
      <NightLayer />
      <DayLayer />
      <DawnLayer />
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, overflow: "hidden" },
  glow: { position: "absolute" },
  moon: { position: "absolute" },
  moonHitbox: {
    position: "absolute",
    width: 60,
    height: 60,
    borderRadius: 999,
  },
  sun: { position: "absolute" },
  star: {
    position: "absolute",
    borderRadius: 999,
    backgroundColor: celestial.night.star,
  },
  content: { flex: 1 },
});
