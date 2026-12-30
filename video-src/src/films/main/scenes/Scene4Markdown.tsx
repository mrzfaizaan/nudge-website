import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { At, at, Camera, ease, fonts, live, MarkPhrase, mix, Pointer, Words } from '../../../kit';
import { BRAND } from '../../../brand';
import { CodeEditorPane, NudgeBanner, OsDesktopStage, type NudgeRollState } from '../../../app-ui';
import { getTaskCountState, NUDGE_COPY } from '../../../data/tasks';
import { TIMELINE } from '../timeline';

export const Scene4Markdown: React.FC = () => {
  const f = useCurrentFrame();

  const idleRaw = live(f, { start: TIMELINE.b4Start, drift: 6, push: 0.016, roll: 0.04, seed: 4, fps: 30 });
  const idleW = at(f, TIMELINE.b4Start, 12, ease.out) * (1 - at(f, TIMELINE.b4End - 18, 12, ease.inOut));
  const mdPush = at(f, TIMELINE.b4Start + 12, 95, ease.inOut);
  const camZoom = mix(mdPush, 1.0, 1.045) * (1 + Math.max(0, idleRaw.scale - 1) * idleW);
  const camX = mix(mdPush, 0, -16) + idleRaw.x * idleW * 0.5;
  const camY = Math.min(-540 * (1 - 1 / camZoom), mix(mdPush, 0, -8) + idleRaw.y * idleW * 0.4);
  const camRz = idleRaw.rotate * idleW * 0.25;

  const counts = getTaskCountState(4, 7);
  const pulse = at(f, TIMELINE.b4Start + 14, 12, ease.out);

  // Single unhurried bidirectional sync roll: glide 18f (546..564) -> settle 12f -> click f576 -> crisp hold
  const ROLL_DOWN = 576;
  const syncFocus = f >= ROLL_DOWN + 6 ? at(f, ROLL_DOWN + 6, 8, ease.inOut) : 0;
  let bannerTask: string = NUDGE_COPY.tasks.proposalMaya;
  let roll: NudgeRollState | undefined;

  if (f >= ROLL_DOWN && f < ROLL_DOWN + 18) {
    roll = {
      outgoingText: NUDGE_COPY.tasks.proposalMaya,
      incomingText: NUDGE_COPY.tasks.clientPrep,
      progress: (f - ROLL_DOWN) / 18,
      dir: 'next',
    };
  } else if (f >= ROLL_DOWN + 18) {
    bannerTask = NUDGE_COPY.tasks.clientPrep;
  }
  const activeLine: 6 | 7 = syncFocus >= 0.5 ? 7 : 6;

  return (
    <AbsoluteFill>
      <Camera cam={{ x: camX, y: camY, zoom: camZoom, rz: camRz }}>
        {/* Cohesive Dark Theme — zero jarring light/dark strobing */}
        <OsDesktopStage
          theme="dark"
          activeApp="Nudge"
          activeFile={NUDGE_COPY.workspaceFile}
          timeLabel="Tue 9:42 AM"
        >
          {/* Left clean plain-text Markdown file window */}
          <At x={96} y={148} anchor="topleft">
            <CodeEditorPane
              filename={NUDGE_COPY.workspaceFile}
              theme="dark"
              width={790}
              height={660}
              lines={[
                { num: 1, text: <span style={{ fontWeight: 700, color: '#F8FAFC' }}># {NUDGE_COPY.heading}</span> },
                { num: 2, text: <span style={{ fontWeight: 600, color: '#94A3B8' }}>## {NUDGE_COPY.breadcrumb}</span> },
                { num: 3, text: <span><span style={{ color: BRAND.emerald }}>- [x]</span> {NUDGE_COPY.tasks.done1}</span> },
                { num: 4, text: <span><span style={{ color: BRAND.emerald }}>- [x]</span> {NUDGE_COPY.tasks.pitchDeck}</span> },
                { num: 5, text: <span>  <span style={{ color: '#38BDF8' }}>*</span> {NUDGE_COPY.tasks.pitchNote}</span> },
                {
                  num: 6,
                  text: (
                    <span style={{ fontWeight: activeLine === 6 ? 600 : 400, color: syncFocus < 0.5 ? '#FFFFFF' : '#94A3B8' }}>
                      <span style={{ color: syncFocus < 0.5 ? BRAND.emerald : '#64748B' }}>- [ ]</span> {NUDGE_COPY.tasks.proposalMaya}
                    </span>
                  ),
                  active: syncFocus < 0.5,
                },
                {
                  num: 7,
                  text: (
                    <span style={{ fontWeight: activeLine === 7 ? 600 : 400, color: syncFocus >= 0.5 ? '#FFFFFF' : '#94A3B8' }}>
                      <span style={{ color: syncFocus >= 0.5 ? BRAND.emerald : '#64748B' }}>- [ ]</span> {NUDGE_COPY.tasks.clientPrep}
                    </span>
                  ),
                  active: syncFocus >= 0.5,
                },
                { num: 8, text: <span>&nbsp;</span> },
                { num: 9, text: <span style={{ fontWeight: 600, color: '#94A3B8' }}>## Admin</span> },
                { num: 10, text: <span><span style={{ color: '#64748B' }}>- [ ]</span> {NUDGE_COPY.tasks.travelAdmin}</span> },
              ]}
            />
          </At>

          {/* Right docked Dark NudgeBanner mirrored live from today.md */}
          <At x={968} y={34} anchor="topleft">
            <div style={{ transform: `scale(${mix(pulse, 0.99, 1)})`, transformOrigin: 'top center' }}>
              <NudgeBanner
                theme="dark"
                width={856}
                heading={NUDGE_COPY.heading}
                counter={counts.counter}
                breadcrumb={NUDGE_COPY.breadcrumb}
                taskText={bannerTask}
                displayMode="action"
                completed={false}
                progressPct={counts.progressPct}
                pinned
                roll={roll}
                activeControl={f >= 564 && f <= ROLL_DOWN + 8 ? 'next' : null}
                pressDip={f >= ROLL_DOWN - 2 && f <= ROLL_DOWN + 6 ? 1 : 0}
              />
            </div>
          </At>

          <Pointer
            start={544}
            exitAt={ROLL_DOWN + 30}
            clicks={[ROLL_DOWN]}
            size={36}
            ring={BRAND.emerald}
            keys={[
              { f: 544, x: 1460, y: 260 },
              { f: 564, x: 1732, y: 152, curve: ease.inOut },
              { f: ROLL_DOWN + 30, x: 1732, y: 152 },
            ]}
          />
        </OsDesktopStage>
      </Camera>

      {/* Right Column Architectural Hero Typography (pre-drawn at Push arrival so frame slides in cleanly) */}
      <MarkPhrase
        text="One plain Markdown file"
        at={TIMELINE.b4Start - 10}
        size={60}
        weight={520}
        color="#FFFFFF"
        x={1394}
        y={440}
        marks={[
          { from: 1, to: 2, at: TIMELINE.b4Start + 14, kind: 'highlight', color: BRAND.emerald, ink: '#FFFFFF' },
          { from: 3, to: 3, at: TIMELINE.b4Start + 36, kind: 'underline', color: BRAND.emerald },
        ]}
      />

      <div
        style={{
          position: 'absolute',
          left: 1030,
          top: 505,
          width: 730,
          pointerEvents: 'none',
        }}
      >
        <Words
          text="No cloud servers. Local, readable, and yours forever"
          start={TIMELINE.b4Start + 18}
          by="word"
          arrive="rise"
          gap={3}
          dur={12}
          align="left"
          width={730}
          style={{
            fontFamily: fonts.inter,
            fontSize: 28,
            fontWeight: 440,
            lineHeight: 1.4,
            color: '#9EB0B6',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
