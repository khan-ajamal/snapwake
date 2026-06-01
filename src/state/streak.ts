// streak.ts — the current wake-up streak. Seeded at 7 (matches the prototype);
// the wake loop will incrementStreak() on a successful dismissal.

import { useSyncExternalStore } from "react";
import { createStore } from "./create-store";

const store = createStore<number>(7);

export const getStreak = store.get;
export const setStreak = (n: number) => store.set(n);
export const incrementStreak = () => store.set(store.get() + 1);
export const resetStreak = () => store.set(0);

export function useStreak(): number {
  return useSyncExternalStore(store.subscribe, store.get, store.get);
}
