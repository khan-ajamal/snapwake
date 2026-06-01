// stats.ts — deterministic data for the Streak screen, ported from stats.jsx.
// The prototype used Math.random; we use a seeded PRNG so the render is pure
// (React Compiler) and the output is stable/testable.

import type { ChallengeItem } from "@/data/items";

/** Tiny deterministic PRNG (mulberry32). */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type ProofLevel = 0 | 0.5 | 1;
export interface ProofCell {
  date: Date;
  level: ProofLevel;
}

/** A 5-week (default 35-day) calendar: recent `streak` days nailed, the rest mixed. */
export function buildProofCalendar(
  streak: number,
  now: Date,
  days = 35,
  seed = 1,
): ProofCell[] {
  const rng = mulberry32(seed);
  return Array.from({ length: days }, (_, i) => {
    const date = new Date(now);
    date.setDate(now.getDate() - (days - 1 - i));
    const within = days - 1 - i < streak;
    const miss = !within && rng() > 0.78;
    const level: ProofLevel = within ? 1 : miss ? 0 : rng() > 0.5 ? 1 : 0.5;
    return { date, level };
  });
}

export interface Proof {
  item: ChallengeItem;
  date: Date;
  secs: number;
}

/** The most recent `count` proofs (item + day + how long it took). */
export function recentProofs(
  items: ChallengeItem[],
  now: Date,
  count = 6,
  seed = 2,
): Proof[] {
  const rng = mulberry32(seed);
  return items.slice(0, count).map((item, i) => {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    return { item, date, secs: 8 + Math.floor(rng() * 22) };
  });
}

/** Headline stat tiles. Demo figures until real wake history is persisted. */
export const STAT_TILES: { label: string; value: string; suffix: string }[] = [
  { label: "Best streak", value: "24", suffix: "days" },
  { label: "Avg. proof time", value: "12", suffix: "seconds" },
  { label: "Items snapped", value: "186", suffix: "total" },
  { label: "Snoozes used", value: "0", suffix: "obviously" },
];
