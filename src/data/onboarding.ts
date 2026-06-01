// onboarding.ts — copy for the 4 intro panels (onboarding.jsx).

export type OnboardArt = 'brand' | 'snap' | 'hunt' | 'snooze';

export interface OnboardPanel {
  art: OnboardArt;
  eyebrow: string;
  title: string;
  body: string;
}

export const ONBOARD_FINISH_ROUTE = '/set-alarm';

export const ONBOARD_PANELS: OnboardPanel[] = [
  {
    art: 'brand',
    eyebrow: 'Welcome to',
    title: 'SnapWake',
    body: 'An alarm you can’t fake, fumble, or sweet-talk your way out of.',
  },
  {
    art: 'snap',
    eyebrow: 'The deal',
    title: 'Snap to dismiss',
    body: 'When it rings, find a random household item and photograph it. That’s the only off switch.',
  },
  {
    art: 'hunt',
    eyebrow: 'Always different',
    title: 'A new hunt daily',
    body: 'A mug. A shoe. Greg the houseplant. The item is random, so your brain has to actually boot up.',
  },
  {
    art: 'snooze',
    eyebrow: 'One more thing',
    title: 'There is no snooze',
    body: 'No “five more minutes.” No bargaining. We both know exactly how that ends.',
  },
];
