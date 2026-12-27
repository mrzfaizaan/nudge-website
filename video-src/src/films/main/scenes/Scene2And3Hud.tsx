import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { approach, At, at, Camera, ease, fonts, live, logScale, mix, Pointer, RiseLine, Words } from '../../../kit';
import { BRAND } from '../../../brand';
import { NudgeBanner, OsDesktopStage, SlideDeckWindow, type NudgeRollState } from '../../../app-ui';
import { getTaskCountState, NUDGE_COPY } from '../../../data/tasks';
import { TIMELINE } from '../timeline';

export const Scene2And3Hud: React.FC = () => {
  const f = useCurrentFrame();

  // Beat 2 (144..286): Wide desktop view -> smooth pan & macro zoom onto left side of banner (256..292)
  // Beat 3 (286..546): Lateral horizontal pan left-to-right across checkbox -> next -> ghost toggle
  const macroIn = at(f, 256, 36, ease.inOut);
  const lateralPan = at(f, 370, 38, ease.inOut);

  const idleRaw = live(f, { start: TIMELINE.b2Start, drift: 5, push: 0.012, roll: 0.04, seed: 2, fps: 30 });
  const idleW = at(f, TIMELINE.b2Start, 18, ease.out) * (1 - at(f, TIMELINE.b3End - 24, 18, ease.inOut));

  const camZoom = logScale(1.0, 1.38, macroIn) * (1 + (idleRaw.scale - 1) * idleW * 0.7);
  const minSafeY = -540 * (1 - 1 / camZoom);
  const camY = Math.min(minSafeY, mix(macroIn, 0, -146) + Math.min(0, idleRaw.y * idleW * 0.35));
  const targetPanX = mix(lateralPan, -195, 195);
  const camX = mix(macroIn, 0, targetPanX) + idleRaw.x * idleW * 0.45;
  const camRz = idleRaw.rotate * idleW * 0.25;

  // Dock slide-in right as Push lands at 144
  const dockP = approach(f, TIMELINE.b2Start - 2, 4.2);
  const bannerY = mix(dockP, -130, 34);

  // Beat 3 unhurried interaction timings (12-14f hover settle BEFORE every click, 38-44f hold after)
  const CHECK_F = 330;
  const ROLL_F = 416;
  const GHOST_F = 482;

  const pitchChecked = f >= CHECK_F && f < ROLL_F + 10;
  const pctClimb = at(f, CHECK_F, 20, ease.out);
  const baseCounts = getTaskCountState(3, 7);
  const doneCounts = getTaskCountState(4, 7);
  const progressPct = f < CHECK_F ? baseCounts.progressPct : mix(pctClimb, baseCounts.progressPct, doneCounts.progressPct);
  const counter = f >= CHECK_F ? doneCounts.counter : baseCounts.counter;

  let taskText: string = NUDGE_COPY.tasks.pitchDeck;
  let completed = pitchChecked;
  let roll: NudgeRollState | undefined;

  if (f >= ROLL_F && f < ROLL_F + 20) {
    roll = {
      outgoingText: NUDGE_COPY.tasks.pitchDeck,
      incomingText: NUDGE_COPY.tasks.proposalMaya,
      progress: (f - ROLL_F) / 20,
      dir: 'next',
    };
    completed = f - ROLL_F <= 10;
  } else if (f >= ROLL_F + 20) {
    taskText = NUDGE_COPY.tasks.proposalMaya;
    completed = false;
  }

  const ghostProgress = f >= GHOST_F ? approach(f, GHOST_F, 4.5) : 0;

  // Pre-click hover settle highlight + press dip
  const checkHover = f >= 316 && f <= CHECK_F + 8;
  const nextHover = f >= 404 && f <= ROLL_F + 8;
  const ghostHover = f >= 470 && f <= GHOST_F + 8;

  const checkDip = f >= CHECK_F - 2 && f <= CHECK_F + 6 ? 1 : 0;
  const nextDip = f >= ROLL_F - 2 && f <= ROLL_F + 6 ? 1 : 0;
  const ghostDip = f >= GHOST_F - 2 && f <= GHOST_F + 6 ? 1 : 0;
  const activeControl = checkHover ? 'checkbox' : nextHover ? 'next' : ghostHover ? 'pin' : null;

  // Slide deck subtly softens during macro check/roll, then brightens cleanly as Ghost fades the banner
  const deckGhostReveal = f >= GHOST_F ? at(f, GHOST_F, 14, ease.out) : 0;
  const deckOpacity = mix(macroIn, 0.94, 0.34) + deckGhostReveal * 0.56;

  const showSubline = f >= TIMELINE.b2Start + 16 && f < TIMELINE.b2End - 2;
  const subFade = at(f, TIMELINE.b2Start + 16, 12, ease.out) * (1 - at(f, TIMELINE.b2End - 18, 14, ease.inOut));

  return (
    <AbsoluteFill>
      <Camera cam={{ x: camX, y: camY, zoom: camZoom, rz: camRz }}>
        <OsDesktopStage
          theme="dark"
          activeApp="Nudge"
          activeFile={NUDGE_COPY.workspaceFile}
          timeLabel="Tue 9:41 AM"
        >
          {/* Slide deck work window offset cleanly to the right column so left macro type stays high-contrast */}
          <At x={885} y={255} anchor="topleft">
            <div style={{ opacity: Math.min(0.95, deckOpacity) }}>
              <SlideDeckWindow theme="dark" width={960} height={620} title="Q3_Launch_Deck.slides" />
            </div>
          </At>

          {/* Real Nudge Banner docked flush under OS menu bar (y = 34, centered at x = 960 -> left = 520) */}
          <At x={520} y={bannerY} anchor="topleft">
            <NudgeBanner
              theme="dark"
              width={880}
              heading={NUDGE_COPY.heading}
              counter={counter}
              breadcrumb={NUDGE_COPY.breadcrumb}
              taskText={taskText}
              displayMode="action"
              completed={completed}
              progressPct={progressPct}
              pinned={f >= GHOST_F - 14}
              ghostProgress={ghostProgress}
              roll={roll}
              activeControl={activeControl}
              pressDip={checkDip || nextDip || ghostDip}
            />
          </At>

          {/* Unhurried pointer: glide 20f -> pause/settle 12-14f -> click -> hold 20f before moving */}
          <Pointer
            start={296}
            exitAt={TIMELINE.b3End - 22}
            clicks={[CHECK_F, ROLL_F, GHOST_F]}
            size={38}
            ring={BRAND.emerald}
            keys={[
              { f: 296, x: 740, y: 230 },
              { f: 316, x: 572, y: 143, curve: ease.inOut },
              { f: CHECK_F + 24, x: 572, y: 143 },
              { f: 404, x: 1306, y: 152, curve: ease.inOut },
              { f: ROLL_F + 24, x: 1306, y: 152 },
              { f: 470, x: 1242, y: 60, curve: ease.inOut },
              { f: TIMELINE.b3End - 22, x: 1242, y: 60 },
            ]}
          />
        </OsDesktopStage>
      </Camera>

      {/* Beat 2 Asymmetric Left Hero Copy */}
      <div
        style={{
          position: 'absolute',
          left: 112,
          top: 345,
          width: 580,
          pointerEvents: 'none',
        }}
      >
        <Words
          text={'Pinned where\nyou work'}
          start={TIMELINE.b2Start + 4}
          by="word"
          arrive="blur"
          dur={16}
          gap={4}
          align="left"
          width={580}
          leaveAt={TIMELINE.b2End - 6}
          accent={['work']}
          accentStyle={{ color: BRAND.emerald }}
          style={{
            fontFamily: fonts.inter,
            fontSize: 68,
            fontWeight: 500,
            lineHeight: 1.06,
            letterSpacing: '-0.025em',
            color: '#FFFFFF',
          }}
        />
        {showSubline && (
          <div
            style={{
              marginTop: 22,
              fontFamily: fonts.inter,
              fontSize: 27,
              fontWeight: 420,
              lineHeight: 1.38,
              color: '#9EB0B6',
              opacity: subFade,
            }}
          >
            Always on top, above every app and tab
          </div>
        )}
      </div>

      {/* Beat 3 Sequential Masked Hero Statements in unobstructed left dark zone */}
      <RiseLine
        text="Check it off"
        at={TIMELINE.b3Start + 10}
        gap={3}
        dur={13}
        leaveAt={374}
        size={64}
        weight={500}
        color="#FFFFFF"
        x={380}
        y={695}
      />
      <RiseLine
        text="Roll to next"
        at={390}
        gap={3}
        dur={13}
        leaveAt={456}
        born={BRAND.emerald}
        size={64}
        weight={500}
        color="#FFFFFF"
        x={380}
        y={695}
      />
      <div style={{ position: 'absolute', left: 160, top: 656, width: 440, pointerEvents: 'none' }}>
        <Words
          text="Fade on hover"
          start={468}
          by="word"
          arrive="rise"
          dur={14}
          gap={5}
          align="center"
          width={440}
          accent={['hover']}
          accentStyle={{ color: BRAND.emerald }}
          style={{
            fontFamily: fonts.inter,
            fontSize: 64,
            fontWeight: 500,
            lineHeight: 1.15,
            letterSpacing: '-0.025em',
            color: '#FFFFFF',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
