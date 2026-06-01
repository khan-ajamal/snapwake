import { ONBOARD_FINISH_ROUTE, ONBOARD_PANELS } from './onboarding';

it('has the four intro panels in order', () => {
  expect(ONBOARD_PANELS).toHaveLength(4);
  expect(ONBOARD_PANELS.map((p) => p.title)).toEqual([
    'SnapWake',
    'Snap to dismiss',
    'A new hunt daily',
    'There is no snooze',
  ]);
});

it('every panel has eyebrow + body copy', () => {
  for (const p of ONBOARD_PANELS) {
    expect(p.eyebrow).toBeTruthy();
    expect(p.body).toBeTruthy();
  }
});

it('opens alarm setup when onboarding is finished', () => {
  expect(ONBOARD_FINISH_ROUTE).toBe('/set-alarm');
});
