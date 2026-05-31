// create-store.ts — a tiny external store over useSyncExternalStore, so the
// app's stores (theme, alarms) don't each re-implement the subscribe/emit glue.
// Each store exposes its own `useX` hook for the React-hooks lint naming rule.

export interface Store<T> {
  get: () => T;
  set: (next: T) => void;
  /** Shallow-merge a patch (handy for object state). */
  update: (patch: Partial<T>) => void;
  subscribe: (listener: () => void) => () => void;
}

export function createStore<T>(initial: T): Store<T> {
  let state = initial;
  const listeners = new Set<() => void>();

  const get = () => state;
  const emit = () => {
    for (const l of listeners) l();
  };
  const set = (next: T) => {
    state = next;
    emit();
  };
  const update = (patch: Partial<T>) => set({ ...state, ...patch });
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  return { get, set, update, subscribe };
}
