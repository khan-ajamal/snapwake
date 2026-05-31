// celestial.ts — bespoke colours for the sky "art" (moon, sun, stars).
// These aren't part of the generated design-system palette (colors.ts), so they
// live here rather than polluting that file. Inner → outer for the radial bodies.

export const celestial = {
  night: {
    glow: { color: '#c9c6e8', opacity: 0.32 },
    moon: ['#fbfbff', '#c8c8df'] as const,
    star: '#ffffff',
  },
  day: {
    glowOpacity: 0.55,
    sun: ['#fff1bd', '#f0b456'] as const,
  },
} as const;
