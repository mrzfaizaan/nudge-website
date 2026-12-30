import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { approach, At, at, Camera, ease, fonts, live, logScale, mix, Pointer, RiseLine, Words } from '../../../kit';
import { BRAND } from '../../../brand';
import { NudgeBanner, OsDesktopStage, SlideDeckWindow, type NudgeRollState } from '../../../app-ui';
import { getTaskCountState, NUDGE_COPY } from '../../../data/tasks';
import { TIMELINE } from '../timeline';

export const Scene2And3Hud: React.FC = () => {
  const f = useCurrentFrame();

  // Beat 2 (118..237): Wide desktop view -> brisk 20f macro zoom onto banner (217..237)
  // Beat 3 (237..521): Check (278) -> brisk 22f Pan -> Roll (348) -> 6px strip zoom-out hold (418..511)
  const CHECK_F = 278;
  const ROLL_F = 348;
  const GHOST_F = 418;

  const arriveGlide = at(f, TIMELINE.b2Start, 99, ease.inOut);
  const macroIn = at(f, 217, 20, ease.inOut);
  const lateralPan = at(f, 314, 22, ease.inOut);
  const ghostZoomOut = f >= GHOST_F + 4 ? at(f, GHOST_F + 4, 22, ease.inOut) : 0;

  const idleRaw = live(f, { start: TIMELINE.b2Start, drift: 5, push: 0.014, roll: 0.04, seed: 2, fps: 30 });
  const idleW = at(f, TIMELINE.b2Start, 14, ease.out) * (1 - at(f, TIMELINE.b3End - 18, 12, ease.inOut));

  const preMacroZoom = logScale(1.0, 1.06, arriveGlide);
  const macroZoom = logScale(preMacroZoom, 1.38, macroIn);
  const camZoom = mix(ghostZoomOut, macroZoom, 1.0) * (1 + (idleRaw.scale - 1) * idleW * 0.65);
  const minSafeY = -540 * (1 - 1 / camZoom);
  const macroCamY = mix(macroIn, mix(arriveGlide, 0, -24), -146);
  const camY = Math.min(minSafeY, mix(ghostZoomOut, macroCamY, 0) + Math.min(0, idleRaw.y * idleW * 0.35));
  const panTargetX = mix(lateralPan, -195, 195);
  const macroCamX = mix(macroIn, mix(arriveGlide, 0, -22), panTargetX);
  const camX = mix(ghostZoomOut, macroCamX, 0) + idleRaw.x * idleW * 0.45;
  const camRz = idleRaw.rotate * idleW * 0.25;

  // Dock slide-in right as Push lands at 118
  const dockP = approach(f, TIMELINE.b2Start - 2, 4.2);
  const bannerY = mix(dockP, -130, 34);

  const pitchChecked = f >= CHECK_F && f < ROLL_F + 10;
  const pctClimb = at(f, CHECK_F, 20, ease.out);
  const baseCounts = getTaskCountState(3, 7);
  const doneCounts = getTaskCountState(4, 7);
  const progressPct = f < CHECK_F ? baseCounts.progressPct : mix(pctClimb, baseCounts.progressPct, doneCounts.progressPct);
  const counter = f >= CHECK_F ? doneCounts.counter : baseCounts.counter;

  let taskText: string = NUDGE_COPY.tasks.pitchDeck;
  let completed = pitchChecked;
  let roll: NudgeRollState | undefined;

  if (f >= ROLL_F && f < ROLL_F + 18) {
    roll = {
      outgoingText: NUDGE_COPY.tasks.pitchDeck,
      incomingText: NUDGE_COPY.tasks.proposalMaya,
      progress: (f - ROLL_F) / 18,
      dir: 'next',
    };
    completed = f - ROLL_F <= 9;
  } else if (f >= ROLL_F + 18) {
    taskText = NUDGE_COPY.tasks.proposalMaya;
    completed = false;
  }

  const ghostProgress = f >= GHOST_F ? approach(f, GHOST_F, 4.8) : 0;

  // Pre-click 12f hover settle highlight + press dip
  const checkHover = f >= 266 && f <= CHECK_F + 8;
  const nextHover = f >= 336 && f <= ROLL_F + 8;
  const ghostHover = f >= 406 && f <= GHOST_F + 6;

  const checkDip = f >= CHECK_F - 2 && f <= CHECK_F + 6 ? 1 : 0;
  const nextDip = f >= ROLL_F - 2 && f <= ROLL_F + 6 ? 1 : 0;
  const ghostDip = f >= GHOST_F - 2 && f <= GHOST_F + 6 ? 1 : 0;
  const activeControl = checkHover ? 'checkbox' : nextHover ? 'next' : ghostHover ? 'pin' : null;

  // Slide deck softens subtly during macro check/roll, then opens full-brightness centered under the 6px strip
  const deckGhostReveal = f >= GHOST_F ? at(f, GHOST_F, 16, ease.out) : 0;
  const deckOpacity = mix(macroIn, 0.94, 0.34) + deckGhostReveal * 0.66;
  const deckX = mix(ghostZoomOut, mix(arriveGlide, 920, 885), 690);
  const deckY = mix(ghostZoomOut, 255, 200);

  const showSubline = f >= TIMELINE.b2Start + 10 && f < TIMELINE.b2End - 2;
  const subFade = at(f, TIMELINE.b2Start + 10, 10, ease.out) * (1 - at(f, TIMELINE.b2End - 14, 12, ease.inOut));

  return (
    <AbsoluteFill>
      <Camera cam={{ x: camX, y: camY, zoom: camZoom, rz: camRz }}>
        <OsDesktopStage
          theme="dark"
          activeApp="Nudge"
          activeFile={NUDGE_COPY.workspaceFile}
          timeLabel="Tue 9:41 AM"
        >
          {/* Real presentation workspace shifts neatly under the 6px hairline strip during 3C hold */}
          <At x={deckX} y={deckY} anchor="topleft">
            <div style={{ opacity: Math.min(1, deckOpacity) }}>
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

          {/* Unhurried pointer: glide 17-18f -> 12f hover settle -> click -> moves cleanly off 6px strip on 3C */}
          <Pointer
            start={248}
            exitAt={506}
            clicks={[CHECK_F, ROLL_F, GHOST_F]}
            size={38}
            ring={BRAND.emerald}
            keys={[
              { f: 248, x: 740, y: 230 },
              { f: 266, x: 572, y: 143, curve: ease.inOut },
              { f: CHECK_F + 20, x: 572, y: 143 },
              { f: 336, x: 1306, y: 152, curve: ease.inOut },
              { f: ROLL_F + 20, x: 1306, y: 152 },
              { f: 406, x: 1242, y: 60, curve: ease.inOut },
              { f: GHOST_F + 8, x: 1242, y: 60 },
              { f: GHOST_F + 28, x: 1440, y: 510, curve: ease.inOut },
              { f: 506, x: 1440, y: 510 },
            ]}
          />
        </OsDesktopStage>
      </Camera>

      {/* Beat 2 Asymmetric Left Hero Copy + Immediate No-Cloud Reinforcement */}
      <div
        style={{
          position: 'absolute',
          left: 112,
          top: 345,
          width: 600,
          pointerEvents: 'none',
        }}
      >
        <Words
          text={'Pinned where\nyou work'}
          start={TIMELINE.b2Start + 2}
          by="word"
          arrive="blur"
          dur={14}
          gap={4}
          align="left"
          width={600}
          leaveAt={TIMELINE.b2End - 4}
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
            No cloud. No accounts. 100% offline above every window.
          </div>
        )}
      </div>

      {/* Beat 3 Sequential Masked Hero Statements in unobstructed left dark zone */}
      <RiseLine
        text="Check it off"
        at={TIMELINE.b3Start + 6}
        gap={3}
        dur={12}
        leaveAt={314}
        size={64}
        weight={500}
        color="#FFFFFF"
        x={380}
        y={695}
      />
      <RiseLine
        text="Roll to next"
        at={322}
        gap={3}
        dur={12}
        leaveAt={390}
        born={BRAND.emerald}
        size={64}
        weight={500}
        color="#FFFFFF"
        x={380}
        y={695}
      />
      <div style={{ position: 'absolute', left: 96, top: 440, width: 540, pointerEvents: 'none' }}>
        <Words
          text={'Auto-hides\nto 6 px'}
          start={404}
          by="word"
          arrive="rise"
          dur={14}
          gap={4}
          align="left"
          width={540}
          accent={['6', 'px']}
          accentStyle={{ color: BRAND.emerald }}
          style={{
            fontFamily: fonts.inter,
            fontSize: 64,
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: '-0.025em',
            color: '#FFFFFF',
          }}
        />
        {f >= 420 && (
          <div
            style={{
              marginTop: 18,
              fontFamily: fonts.inter,
              fontSize: 25,
              fontWeight: 420,
              lineHeight: 1.38,
              color: '#9EB0B6',
              opacity: at(f, 420, 14, ease.out),
            }}
          >
            Full workspace stays clear until you hover
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
