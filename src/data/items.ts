// items.ts — catalog of random challenge items, ported from icons.jsx (SW_ITEMS).

export interface ChallengeItem {
  icon: string; // matches a key in the Icon component's household set
  name: string;
  hint: string;
}

export const SW_ITEMS: ChallengeItem[] = [
  {
    icon: "mug",
    name: "a MUG",
    hint: "the thing you’ll need in 5 minutes anyway",
  },
  {
    icon: "toothbrush",
    name: "a TOOTHBRUSH",
    hint: "your teeth will thank us",
  },
  { icon: "shoe", name: "a SHOE", hint: "just one. we’re not monsters" },
  { icon: "plant", name: "a HOUSEPLANT", hint: "say good morning to Greg" },
  { icon: "book", name: "a BOOK", hint: "remember those?" },
  {
    icon: "remote",
    name: "a REMOTE",
    hint: "found between the cushions, probably",
  },
  { icon: "bottle", name: "a BOTTLE", hint: "hydration nation" },
  { icon: "keys", name: "your KEYS", hint: "you’ll lose them again by noon" },
  { icon: "lamp", name: "a LAMP", hint: "let there be light" },
  { icon: "headphones", name: "HEADPHONES", hint: "silence the world, gently" },
  { icon: "spoon", name: "a SPOON", hint: "cereal awaits" },
  { icon: "glasses", name: "GLASSES", hint: "so you can actually see this" },
];

/** Pick a random challenge item, optionally excluding one by name. */
export function randomItem(
  exclude?: string,
  rng: () => number = Math.random,
): ChallengeItem {
  const pool = SW_ITEMS.filter((i) => i.name !== exclude);
  return pool[Math.floor(rng() * pool.length)];
}
