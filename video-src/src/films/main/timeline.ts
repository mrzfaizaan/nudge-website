export const FPS = 30;
export const BPM = 152.01;
export const BEAT_FRAMES = 11.84; // 76 BPM half-time lo-fi groove (~23.68 f/bar beat)

export const TIMELINE = {
  b1Start: 0,
  b1End: 144,   // 4.80 s  — Problem -> Push up into desktop
  b2Start: 144,
  b2End: 286,   // 9.53 s  — Nudge docks cleanly -> pan/zoom to banner left
  b3Start: 286,
  b3End: 546,   // 18.20 s — Sequential Check (330) -> Roll (416) -> Ghost (482)
  b4Start: 546,
  b4End: 712,   // 23.73 s — Dark Markdown file live sync (620)
  b5Start: 712,
  b5End: 925,   // 30.83 s — Expand -> Quick-add (810) -> Drag reorder (850..886)
  b6Start: 925,
  b6Close: 1055, // 35.17 s — Proof check-off (968) + Data Compare -> Lockup
  total: 1140,  // 38.00 s exact
} as const;

export const JOINS = [0, 144, 286, 546, 712, 925] as const;

export const T = {
  ...TIMELINE,
  lockup: TIMELINE.b6Close,
} as const;

export const HERO_LOOP_DURATION = 240; // 8.00 s @ 30 fps

export const duration = TIMELINE.total;
export const heroLoopDuration = HERO_LOOP_DURATION;
