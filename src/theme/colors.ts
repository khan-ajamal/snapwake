/**
 * SnapWake — color tokens (React Native ready)
 * Auto-generated from the design system. All values are sRGB hex / rgba.
 *
 * The palette is time-of-day aware ("skies": night | day | dawn) and the
 * accent + sunrise recolor per sky. Pick a sky + accent at runtime and read
 * the matching block. Originals were authored in OKLCH; these are the exact
 * sRGB conversions (OKLab -> linear sRGB -> gamma).
 *
 * Gradients: use expo-linear-gradient / react-native-linear-gradient.
 *   <LinearGradient colors={g.colors} locations={g.locations}
 *     start={{x:0.5,y:0}} end={{x:0.5,y:1}} />   // 180deg = top -> bottom
 * Radial glows (sun, horizon) need react-native-radial-gradient (or an
 * Image/SVG); the listed colors are the inner -> outer stops.
 */
export const colors = {
  "brand": {
    "coral": "#f86e42",
    "coralBright": "#ff8a56",
    "coralDeep": "#cb4832",
    "amber": "#f9bb51",
    "iris": "#847ae8",
    "mint": "#56d1a3",
    "onAccent": "#fff9ef",
    "white": "#ffffff",
    "black": "#000000"
  },
  "skies": {
    "night": {
      "bg": "#0e0d1e",
      "bg2": "#060613",
      "surface": "#1c1b2f",
      "surface2": "#28273d",
      "text": "#f4f4fc",
      "dim": "#a2a3b4",
      "faint": "#6f6f83",
      "hairline": "rgba(255, 255, 255, 0.1)",
      "backgroundGradient": {
        "colors": [
          "#120e22",
          "#04030c"
        ],
        "locations": [
          0,
          1
        ]
      },
      "glowA": "#33244b",
      "glowB": "#172146"
    },
    "day": {
      "bg": "#f9f2ea",
      "bg2": "#f3e9df",
      "surface": "#fffdf9",
      "surface2": "#fcf6ee",
      "text": "#281d15",
      "dim": "#6f6056",
      "faint": "#a2968c",
      "hairline": "rgba(30, 19, 14, 0.10)",
      "backgroundGradient": {
        "colors": [
          "#f9f4ec",
          "#f9ece1"
        ],
        "locations": [
          0,
          1
        ]
      },
      "glowA": "#fee3c5"
    },
    "dawn": {
      "bg": "#1b091f",
      "bg2": "#0d0312",
      "surface": "rgba(255, 255, 255, 0.1)",
      "surface2": "rgba(255, 255, 255, 0.15)",
      "text": "#f5ede7",
      "dim": "#dbc6b8",
      "faint": "#b79787",
      "hairline": "rgba(255, 255, 255, 0.15)"
    }
  },
  "accents": {
    "coral": {
      "swatch": "#ef6a3f",
      "night": {
        "base": "#db6e4c",
        "bright": "#ed8a5e",
        "deep": "#b94834",
        "glow": "rgba(219, 110, 76, 0.4)"
      },
      "day": {
        "base": "#ef6a3f",
        "bright": "#ff8c56",
        "deep": "#c8452f",
        "glow": "rgba(239, 106, 63, 0.4)"
      },
      "dawn": {
        "base": "#f27f5c",
        "bright": "#ff9e70",
        "deep": "#ca5843",
        "glow": "rgba(242, 127, 92, 0.48)"
      },
      "sunrise": {
        "sunCore": "#ffc992",
        "sunMid": "#fc8f6e",
        "sunEdge": "#dd6d49",
        "horizonGlow": "rgba(185, 116, 46, 0.45)",
        "ray": "rgba(221, 155, 95, 0.16)",
        "skyGradient": {
          "colors": [
            "#0d0312",
            "#260617",
            "#551018",
            "#7c2f00"
          ],
          "locations": [
            0,
            0.42,
            0.76,
            1
          ]
        },
        "horizonRadial": [
          "#a56217",
          "#8b3111"
        ]
      }
    },
    "tangerine": {
      "swatch": "#e27900",
      "night": {
        "base": "#d07b18",
        "bright": "#df963c",
        "deep": "#b15300",
        "glow": "rgba(208, 123, 24, 0.4)"
      },
      "day": {
        "base": "#e27900",
        "bright": "#f29b1d",
        "deep": "#bf5300",
        "glow": "rgba(226, 121, 0, 0.4)"
      },
      "dawn": {
        "base": "#e68c2c",
        "bright": "#f8ab4f",
        "deep": "#c26300",
        "glow": "rgba(230, 140, 44, 0.48)"
      },
      "sunrise": {
        "sunCore": "#f9d28a",
        "sunMid": "#f49752",
        "sunEdge": "#d67523",
        "horizonGlow": "rgba(170, 126, 26, 0.45)",
        "ray": "rgba(205, 164, 84, 0.16)",
        "skyGradient": {
          "colors": [
            "#0b0414",
            "#220820",
            "#531800",
            "#723a00"
          ],
          "locations": [
            0,
            0.42,
            0.76,
            1
          ]
        },
        "horizonRadial": [
          "#976c00",
          "#863900"
        ]
      }
    },
    "magenta": {
      "swatch": "#ee6184",
      "night": {
        "base": "#da6881",
        "bright": "#ef8191",
        "deep": "#b4446b",
        "glow": "rgba(218, 104, 129, 0.4)"
      },
      "day": {
        "base": "#ee6184",
        "bright": "#ff8296",
        "deep": "#c3406f",
        "glow": "rgba(238, 97, 132, 0.4)"
      },
      "dawn": {
        "base": "#f17993",
        "bright": "#ff96a6",
        "deep": "#c65379",
        "glow": "rgba(241, 121, 147, 0.48)"
      },
      "sunrise": {
        "sunCore": "#ffbdbc",
        "sunMid": "#f789b1",
        "sunEdge": "#d86692",
        "horizonGlow": "rgba(196, 102, 104, 0.45)",
        "ray": "rgba(232, 142, 142, 0.16)",
        "skyGradient": {
          "colors": [
            "#090415",
            "#220820",
            "#531027",
            "#7f2731"
          ],
          "locations": [
            0,
            0.42,
            0.76,
            1
          ]
        },
        "horizonRadial": [
          "#b05457",
          "#872c52"
        ]
      }
    },
    "iris": {
      "swatch": "#9084fe",
      "night": {
        "base": "#8a83e7",
        "bright": "#a499f7",
        "deep": "#6862c5",
        "glow": "rgba(138, 131, 231, 0.4)"
      },
      "day": {
        "base": "#9084fe",
        "bright": "#ad9eff",
        "deep": "#6d64d7",
        "glow": "rgba(144, 132, 254, 0.4)"
      },
      "dawn": {
        "base": "#9c95fe",
        "bright": "#baaeff",
        "deep": "#7671d6",
        "glow": "rgba(156, 149, 254, 0.48)"
      },
      "sunrise": {
        "sunCore": "#ecc5ff",
        "sunMid": "#b0a0ff",
        "sunEdge": "#927fe7",
        "horizonGlow": "rgba(156, 112, 188, 0.45)",
        "ray": "rgba(192, 151, 223, 0.16)",
        "skyGradient": {
          "colors": [
            "#030617",
            "#140d2c",
            "#3a1c55",
            "#503983"
          ],
          "locations": [
            0,
            0.42,
            0.76,
            1
          ]
        },
        "horizonRadial": [
          "#8a5fa9",
          "#534294"
        ]
      }
    },
    "mint": {
      "swatch": "#00b87d",
      "night": {
        "base": "#00ad7c",
        "bright": "#32c297",
        "deep": "#008b55",
        "glow": "rgba(0, 173, 124, 0.4)"
      },
      "day": {
        "base": "#00b87d",
        "bright": "#00d09d",
        "deep": "#009457",
        "glow": "rgba(0, 184, 125, 0.4)"
      },
      "dawn": {
        "base": "#0bc18d",
        "bright": "#49daac",
        "deep": "#009b64",
        "glow": "rgba(11, 193, 141, 0.48)"
      },
      "sunrise": {
        "sunCore": "#8cedd4",
        "sunMid": "#40cd9b",
        "sunEdge": "#00ae7b",
        "horizonGlow": "rgba(0, 157, 130, 0.45)",
        "ray": "rgba(81, 193, 167, 0.16)",
        "skyGradient": {
          "colors": [
            "#000717",
            "#001924",
            "#003c2b",
            "#005d32"
          ],
          "locations": [
            0,
            0.42,
            0.76,
            1
          ]
        },
        "horizonRadial": [
          "#008a70",
          "#006740"
        ]
      }
    }
  }
} as const;

export type SkyName = 'night' | 'day' | 'dawn';
export type AccentName = keyof typeof colors.accents;

/** Resolve the live theme for a given sky + accent (mirrors the prototype). */
export function theme(sky: SkyName, accent: AccentName = 'coral') {
  const a = colors.accents[accent];
  return {
    ...colors.skies[sky],
    accent: a[sky].base,
    accentBright: a[sky].bright,
    accentDeep: a[sky].deep,
    glow: a[sky].glow,
    sunrise: a.sunrise, // dawn-only: used on the wake-up loop
  };
}
