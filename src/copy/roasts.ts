// roasts.ts — SnapWake voice, ported from the prototype's copy.jsx.
// Roast intensity: gentle | cheeky | savage.

export type RoastLevel = "gentle" | "cheeky" | "savage";
export type CopyCategory = "ring" | "snooze" | "scan" | "success" | "wrongItem";

export const SW_COPY: Record<CopyCategory, Record<RoastLevel, string[]>> = {
  ring: {
    gentle: [
      "Good morning. Time to rise.",
      "A new day is waiting for you.",
      "Gently now — up we get.",
    ],
    cheeky: [
      "Still horizontal? Bold move.",
      "The bed is not your friend right now.",
      "Up. We had a deal.",
      "Morning, sleepyhead. Chop chop.",
    ],
    savage: [
      "Oh, you’re STILL in bed?",
      "The audacity. Vertical. Now.",
      "Your dreams were not that good.",
      "Get up before I get personal.",
    ],
  },
  snooze: {
    gentle: [
      "No snooze today — you’ve got this.",
      "Let’s skip the snooze, shall we?",
      "Trust me, you’ll thank yourself.",
    ],
    cheeky: [
      "There is no snooze. We discussed this.",
      "Nice try. The button’s shy.",
      "Snooze is a myth. Like your alarm being optional.",
      "Catch me if you can.",
    ],
    savage: [
      "Absolutely not.",
      "Snooze? In THIS economy?",
      "The button left. It’s tired of you.",
      "You and I both know how this ends.",
    ],
  },
  scan: {
    gentle: ["Looking…", "Verifying…", "Almost there…"],
    cheeky: [
      "Verifying you’re vertical…",
      "Checking you’re not faking it…",
      "Running awake-detection…",
      "Counting your pixels…",
    ],
    savage: [
      "Proving you’re conscious…",
      "Scanning for signs of life…",
      "Lie-detector engaged…",
    ],
  },
  success: {
    gentle: [
      "You did it. Have a lovely day.",
      "Wide awake. Beautifully done.",
      "Morning conquered.",
    ],
    cheeky: [
      "Fine. You’re awake. Go on then.",
      "Look at you, functioning.",
      "Verified human. Carry on.",
      "Begrudgingly impressed.",
    ],
    savage: [
      "Ugh, fine. You win this round.",
      "Awake AND smug. Great.",
      "Proof accepted. Don’t let it go to your head.",
    ],
  },
  wrongItem: {
    gentle: [
      "Not quite — that’s not it.",
      "Close! Wrong item, though.",
      "Almost. Have another go.",
    ],
    cheeky: [
      "That’s not it, but nice photography.",
      "Wrong thing, right energy.",
      "Bold reinterpretation. No.",
      "Confidently incorrect.",
    ],
    savage: [
      "Are your eyes even open?",
      "Swing and a miss.",
      "That’s not even close.",
      "Respectfully — no.",
    ],
  },
};

/** Pick a line by seed (wraps), or at random when no seed is given. */
export function pick<T>(arr: T[], seed?: number): T {
  return arr[(seed ?? Math.floor(Math.random() * arr.length)) % arr.length];
}
