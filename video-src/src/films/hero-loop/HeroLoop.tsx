import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { approach, At, at, Camera, ease, mix, Pointer } from '../../kit';
import { BRAND } from '../../brand';
import { CodeEditorPane, NudgeBanner, OsDesktopStage, type NudgeRollState } from '../../app-ui';
import { getTaskCountState, NUDGE_COPY } from '../../data/tasks';

// 8.0 s seamless loop (240 frames @ 30 fps, 1280x800) for above-the-fold Hero right column
export const heroLoopDuration = 240;

export const HeroLoop: React.FC = () => {
  const f = useCurrentFrame();
  const N = heroLoopDuration;
  const phase = (2 * Math.PI * f) / N;

  // Keep top OS bar anchored flush at screenY = 0 across subtle breathing zoom (1.00 -> 1.022)
  const camZoom = 1.0 + 0.022 * (0.5 - 0.5 * Math.cos(phase));
  const camX = Math.sin(phase) * 3;
  const camY = -400 * (1 - 1 / camZoom);

  // Seamless ghost strip <-> full banner cycle: f0 & f239 match in collapsed ghost strip
  const openP = f < 196 ? approach(f, 8, 4.5) : 1;
  const closeP = f >= 198 ? at(f, 198, 34, ease.inOut) : 0;
  const ghostProgress = Math.max(0, Math.min(1, 1 - openP + closeP));

  // Click checkbox at f74 -> live sync in today.md -> roll to next at f124 -> smooth reset under ghost collapse
  const CHECK_F = 74;
  const ROLL_F = 124;

  const baseCounts = getTaskCountState(3, 7);
  const doneCounts = getTaskCountState(4, 7);

  const completedInBanner = f >= CHECK_F && f < ROLL_F + 10;
  const completedInMd = f >= CHECK_F && f < 212;
  const climb =
    f >= CHECK_F && f < 198
      ? at(f, CHECK_F, 18, ease.out)
      : f >= 198
      ? 1 - at(f, 198, 28, ease.inOut)
      : 0;
  const progressPct = mix(climb, baseCounts.progressPct, doneCounts.progressPct);

  let roll: NudgeRollState | undefined;
  let taskText: string = NUDGE_COPY.tasks.pitchDeck;
  let counter = f >= CHECK_F && f < 212 ? doneCounts.counter : baseCounts.counter;

  if (f >= ROLL_F && f < ROLL_F + 18) {
    roll = {
      outgoingText: NUDGE_COPY.tasks.pitchDeck,
      incomingText: NUDGE_COPY.tasks.proposalMaya,
      progress: (f - ROLL_F) / 18,
      dir: 'next',
    };
  } else if (f >= ROLL_F + 18 && f < 212) {
    taskText = NUDGE_COPY.tasks.proposalMaya;
  }

  return (
    <AbsoluteFill>
      <Camera cam={{ x: camX, y: camY, zoom: camZoom }}>
        <OsDesktopStage
          width={1280}
          height={800}
          theme="dark"
          activeApp="Nudge"
          activeFile={NUDGE_COPY.workspaceFile}
          compact
          showDock
          timeLabel="Tue 9:41 AM"
        >
          {/* Underlying today.md synced live with banner */}
          <At x={640} y={465}>
            <CodeEditorPane
              filename={NUDGE_COPY.workspaceFile}
              theme="dark"
              width={980}
              height={468}
              lines={[
                { num: 1, text: <span style={{ color: '#FFFFFF', fontWeight: 700 }}># {NUDGE_COPY.heading}</span> },
                { num: 2, text: <span style={{ color: '#9898AE' }}>## {NUDGE_COPY.breadcrumb}</span> },
                {
                  num: 3,
                  active: f < ROLL_F || f >= 212,
                  text: (
                    <span>
                      <span style={{ color: BRAND.emerald }}>{completedInMd ? '- [x]' : '- [ ]'}</span>{' '}
                      <span style={{ textDecoration: completedInMd ? 'line-through' : 'none', opacity: completedInMd ? 0.55 : 1 }}>
                        {NUDGE_COPY.tasks.pitchDeck}
                      </span>
                    </span>
                  ),
                },
                {
                  num: 4,
                  text: (
                    <span>
                      {'  '}
                      <span style={{ color: '#60A5FA' }}>*</span> {NUDGE_COPY.tasks.pitchNote}
                    </span>
                  ),
                },
                {
                  num: 5,
                  active: f >= ROLL_F && f < 212,
                  text: (
                    <span>
                      <span style={{ color: BRAND.emerald }}>- [ ]</span> {NUDGE_COPY.tasks.proposalMaya}
                    </span>
                  ),
                },
                {
                  num: 6,
                  text: (
                    <span>
                      <span style={{ color: '#6E6E88' }}>- [ ]</span> {NUDGE_COPY.tasks.clientPrep}
                    </span>
                  ),
                },
              ]}
            />
          </At>

          {/* Real Nudge Banner docked cleanly underneath 30 px OS Menu Bar (left=230, top=30, width=820) */}
          <At x={230} y={30} anchor="topleft">
            <NudgeBanner
              theme="dark"
              width={820}
              heading={NUDGE_COPY.heading}
              counter={counter}
              breadcrumb={NUDGE_COPY.breadcrumb}
              taskText={taskText}
              displayMode="action"
              completed={completedInBanner}
              progressPct={progressPct}
              pinned
              ghostProgress={ghostProgress}
              roll={roll}
              activeControl={f >= 70 && f <= 80 ? 'checkbox' : f >= 120 && f <= 130 ? 'next' : null}
              pressDip={f >= 72 && f <= 77 || f >= 122 && f <= 127 ? 1 : 0}
            />
          </At>

          {/* Subtle pointer demonstrating check-off & roll-to-next */}
          <Pointer
            start={46}
            exitAt={168}
            clicks={[CHECK_F, ROLL_F]}
            size={34}
            ring={BRAND.emerald}
            keys={[
              { f: 46, x: 460, y: 240 },
              { f: CHECK_F - 3, x: 282, y: 139, curve: ease.inOut },
              { f: CHECK_F + 14, x: 282, y: 139 },
              { f: ROLL_F - 3, x: 956, y: 148, curve: ease.inOut },
              { f: 168, x: 956, y: 148 },
            ]}
          />
        </OsDesktopStage>
      </Camera>
    </AbsoluteFill>
  );
};
