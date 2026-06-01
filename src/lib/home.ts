// Home-screen text helpers, ported from home.jsx.

/** Time-of-day greeting (mirrors home.jsx). */
export function greeting(now: Date): string {
  const h = now.getHours();
  if (h < 5) return "Still up?";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

/** "rings in" label: hours+minutes when >=1h away, else minutes+seconds. */
export function formatRingsIn(cd: {
  h: number;
  m: number;
  sec: number;
}): string {
  return cd.h > 0 ? `${cd.h}h ${cd.m}m` : `${cd.m}m ${cd.sec}s`;
}
