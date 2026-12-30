export const FPS = 30;
export const BPM = 152.01;
export const BEAT_FRAMES = 11.84; // 76 BPM half-time lo-fi groove (~23.68 f/bar beat)

export const TIMELINE = {
  b1Start: 0,
  b1End: 118,   // 3.93 s  — Beat 10: Cloud bloat -> 10f Push up into desktop
  b2Start: 118,
  b2End: 237,   // 7.90 s  — Beat 20: Pinned + No-cloud arrival -> fast zoom to banner
  b3Start: 237,
  b3End: 521,   // 17.37 s — Beat 44: Check (278) -> Roll (348) -> 6px Hold (418..511)
  b4Start: 521,
  b4End: 663,   // 22.10 s — Beat 56: Dark offline Markdown live sync (576)
  b5Start: 663,
  b5End: 852,   // 28.40 s — Beat 72: Expand (681) -> Quick-add (749) -> Drag (783..815)
  b6Start: 852,
  b6Close: 1042, // 34.73 s — Beat 88: Check (886) + Bloat vs No-Cloud (947) -> Trial + $9 Lockup
  total: 1140,  // 38.00 s exact
} as const;

export const JOINS = [0, 118, 237, 521, 663, 852] as const;

export const T = {
  ...TIMELINE,
  lockup: TIMELINE.b6Close,
} as const;

export const HERO_LOOP_DURATION = 240; // 8.00 s @ 30 fps

export const duration = TIMELINE.total;
export const heroLoopDuration = HERO_LOOP_DURATION;
