import { mulberry32 } from './rng';

export interface ConfettiBit {
  key: number;
  left: number;
  top: number;
  tx: number;
  ty: number;
  rot: number;
  dur: number;
  delay: number;
  w: number;
  h: number;
  round: boolean;
  colorIndex: number;
}

export function buildConfetti(seed = 1, n = 46): ConfettiBit[] {
  const rng = mulberry32(seed);

  return Array.from({ length: n }, (_, i) => {
    const ang = rng() * Math.PI * 2;
    const dist = 120 + rng() * 240;

    return {
      key: i,
      left: 50 + (rng() - 0.5) * 46,
      top: 30 + (rng() - 0.5) * 20,
      tx: Math.cos(ang) * dist,
      ty: Math.sin(ang) * dist * 0.9 + 230,
      rot: (rng() - 0.5) * 900,
      dur: 1.5 + rng() * 1.6,
      delay: rng() * 0.25,
      w: 7 + rng() * 7,
      h: 9 + rng() * 12,
      round: rng() > 0.6,
      colorIndex: i % 6,
    };
  });
}
