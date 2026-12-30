import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { approach, At, at, Camera, ease, fonts, live, Pointer, Words } from '../../../kit';
import { BRAND } from '../../../brand';
import { NudgeBanner, NudgeExpandedView, OsDesktopStage, type ExpandedRowItem } from '../../../app-ui';
import { buildExpandedItems, getTaskCountState, NUDGE_COPY } from '../../../data/tasks';
import { TIMELINE } from '../timeline';

export const Scene5Control: React.FC = () => {
  const f = useCurrentFrame();

  // Punchy 2-act control sequence (189 frames = 6.30 s):
  // 5A: Expand (681) -> Focus input (708) -> Type "Book dentist appointment" (713..745) -> Commit (749)
  // 5B: Glide down (753..771) -> Settle 12f (771..783) -> Drag up cleanly (783..815) -> Hold (815..842)
  const EXPAND_F = 681;
  const FOCUS_F = 708;
  const TYPE_START = 713;
  const COMMIT_F = 749;
  const DRAG_START = 783;
  const DRAG_END = 815;

  const focusIn = at(f, TIMELINE.b5Start + 8, 52, ease.inOut);
  const dragPush = at(f, COMMIT_F - 8, DRAG_END - (COMMIT_F - 8), ease.inOut);
  const idleRaw = live(f, { start: TIMELINE.b5Start, drift: 6, push: 0.018, roll: 0.06, seed: 5, fps: 30 });
  const idleW = at(f, TIMELINE.b5Start, 12, ease.out) * (1 - at(f, TIMELINE.b5End - 18, 12, ease.inOut));
  const camZoom = (1 + focusIn * 0.14 + dragPush * 0.05) * (1 + Math.max(0, idleRaw.scale - 1) * idleW);
  const camX = focusIn * 108 + dragPush * 16 + idleRaw.x * idleW * 0.55;
  const camY = Math.min(-540 * (1 - 1 / camZoom), focusIn * -54 - dragPush * 18 + idleRaw.y * idleW * 0.45);
  const camRz = idleRaw.rotate * idleW * 0.25;

  const typedLen =
    f < TYPE_START || f >= COMMIT_F
      ? 0
      : Math.min(NUDGE_COPY.tasks.addedTask.length, Math.floor(((f - TYPE_START) / (COMMIT_F - 4 - TYPE_START)) * NUDGE_COPY.tasks.addedTask.length));
  const inputText = typedLen > 0 ? NUDGE_COPY.tasks.addedTask.slice(0, typedLen) : '';
  const includeAdded = f >= COMMIT_F;
  const counts = includeAdded ? getTaskCountState(4, 8) : getTaskCountState(4, 7);

  const expandP = f >= EXPAND_F ? approach(f, EXPAND_F, 4.0) : 0;

  const dragPhase = f >= DRAG_START ? at(f, DRAG_START, DRAG_END - DRAG_START, ease.inOut) : 0;
  const dragging = f >= DRAG_START && f < DRAG_END;
  const base = buildExpandedItems({
    pitchDone: true,
    reorderedProposalFirst: false,
    includeAddedTask: includeAdded,
  });
  const expandedItems: ExpandedRowItem[] = base.map((item) => {
    if (item.id === 'pitch-deck' || item.id === 'pitch-note') {
      return { ...item, translateY: dragPhase * 42, dragOver: dragging && item.id === 'pitch-deck' };
    }
    if (item.id === 'proposal-maya') {
      return { ...item, dragging, translateY: -dragPhase * 84, active: f >= DRAG_START - 8 };
    }
    return item;
  });

  const activeControl = f >= 671 && f <= EXPAND_F + 8 ? 'expand' : null;
  const pressDip = f >= EXPAND_F - 2 && f <= EXPAND_F + 5 ? 1 : 0;

  return (
    <AbsoluteFill>
      <Camera cam={{ x: camX, y: camY, zoom: camZoom, rz: camRz }}>
        <OsDesktopStage
          theme="dark"
          activeApp="Nudge"
          activeFile={NUDGE_COPY.workspaceFile}
          timeLabel="Tue 9:43 AM"
        >
          {/* Real Dark Nudge Banner + Drawer anchored right architectural half */}
          <At x={960} y={34} anchor="topleft">
            <NudgeBanner
              theme="dark"
              width={840}
              heading={NUDGE_COPY.heading}
              counter={counts.counter}
              breadcrumb={NUDGE_COPY.breadcrumb}
              taskText={NUDGE_COPY.tasks.proposalMaya}
              displayMode="action"
              completed={false}
              progressPct={counts.progressPct}
              pinned
              activeControl={activeControl}
              pressDip={pressDip}
            >
              {f >= EXPAND_F && expandP > 0.02 && (
                <NudgeExpandedView
                  theme="dark"
                  items={expandedItems}
                  inputText={inputText}
                  openProgress={expandP}
                />
              )}
            </NudgeBanner>
          </At>

          <Pointer
            start={TIMELINE.b5Start - 6}
            exitAt={TIMELINE.b5End - 16}
            clicks={[EXPAND_F, FOCUS_F, DRAG_START]}
            size={38}
            ring={BRAND.emerald}
            keys={[
              { f: TIMELINE.b5Start - 6, x: 1580, y: 205 },
              { f: 671, x: 1744, y: 143, curve: ease.inOut },
              { f: EXPAND_F + 8, x: 1744, y: 143 },
              { f: FOCUS_F - 6, x: 1220, y: 222, curve: ease.inOut },
              { f: COMMIT_F + 4, x: 1220, y: 222 },
              { f: 771, x: 1320, y: 456, curve: ease.inOut },
              { f: DRAG_START, x: 1320, y: 456 },
              { f: DRAG_END, x: 1320, y: 372, curve: ease.inOut },
              { f: TIMELINE.b5End - 16, x: 1320, y: 372 },
            ]}
          />
        </OsDesktopStage>
      </Camera>

      {/* Left Architectural Hero Copy */}
      <div
        style={{
          position: 'absolute',
          left: 112,
          top: 340,
          width: 720,
          pointerEvents: 'none',
        }}
      >
        <Words
          text={'Add tasks\nin seconds'}
          start={TIMELINE.b5Start + 2}
          by="word"
          arrive="slide"
          gap={4}
          dur={14}
          align="left"
          width={700}
          leaveAt={DRAG_START - 12}
          accent={['seconds']}
          accentStyle={{ color: BRAND.emerald }}
          style={{
            fontFamily: fonts.inter,
            fontSize: 66,
            fontWeight: 500,
            lineHeight: 1.08,
            letterSpacing: '-0.025em',
            color: '#FFFFFF',
          }}
        />
        <Words
          text={'Drag to\nreprioritize'}
          start={DRAG_START - 8}
          by="word"
          arrive="scale"
          gap={5}
          dur={16}
          align="left"
          width={700}
          accent={['reprioritize']}
          accentStyle={{ color: BRAND.emerald }}
          style={{
            fontFamily: fonts.inter,
            fontSize: 66,
            fontWeight: 500,
            lineHeight: 1.08,
            letterSpacing: '-0.025em',
            color: '#FFFFFF',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
