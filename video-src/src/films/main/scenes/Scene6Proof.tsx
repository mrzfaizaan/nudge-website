import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { approach, At, at, Brand, Camera, ease, fonts, live, mix, Pointer, WeightLine } from '../../../kit';
import { BRAND } from '../../../brand';
import { NudgeBanner, NudgeWordmarkLockup, OsDesktopStage } from '../../../app-ui';
import { getTaskCountState, NUDGE_COPY } from '../../../data/tasks';
import { TIMELINE } from '../timeline';

export const Scene6Proof: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isClose = f >= TIMELINE.b6Close;
  const CHECK_F = 968;

  // 6A: Live check-off & data comparison strip
  const beforeCounts = getTaskCountState(4, 8);
  const afterCounts = getTaskCountState(5, 8);
  const checked = f >= CHECK_F;
  const pctClimb = at(f, CHECK_F, 20, ease.out);
  const progressPct = checked ? mix(pctClimb, beforeCounts.progressPct, afterCounts.progressPct) : beforeCounts.progressPct;
  const counter = checked ? afterCounts.counter : beforeCounts.counter;

  const idleRaw = live(f, { start: TIMELINE.b6Start, drift: 4, push: 0.01, roll: 0.03, seed: 6, fps: 30 });
  const idleW = at(f, TIMELINE.b6Start, 14, ease.out) * (1 - at(f, TIMELINE.b6Close - 12, 12, ease.inOut));
  const camZoom = 1 + Math.max(0, idleRaw.scale - 1) * idleW;
  const camY = Math.min(-540 * (1 - 1 / camZoom), idleRaw.y * idleW * 0.3);

  const cardIn = approach(f, TIMELINE.b6Start - 18, 4.5);

  // 6B: Finale Lockup (arrives immediately at b6Close=1055 and holds cleanly to 1140)
  const wordmarkIn = approach(f, TIMELINE.b6Close, 4.2);
  const dotBounce =
    f >= TIMELINE.b6Close + 10
      ? 1 + 0.32 * spring({ frame: f - (TIMELINE.b6Close + 10), fps, config: { stiffness: 320, damping: 14 } }) * (1 - at(f, TIMELINE.b6Close + 16, 14, ease.out))
      : 0.2;
  const pillIn = at(f, TIMELINE.b6Close + 14, 14, ease.out);

  return (
    <AbsoluteFill>
      {!isClose ? (
        <AbsoluteFill>
          <Camera cam={{ x: idleRaw.x * idleW * 0.3, y: camY, zoom: camZoom, rz: 0 }}>
            <OsDesktopStage
              theme="dark"
              activeApp="Nudge"
              activeFile={NUDGE_COPY.workspaceFile}
              showDock={false}
              timeLabel="Tue 9:44 AM"
            >
              {/* Top-center Nudge Banner completing 4/8 -> 5/8 */}
              <At x={520} y={34} anchor="topleft">
                <NudgeBanner
                  theme="dark"
                  width={880}
                  heading={NUDGE_COPY.heading}
                  counter={counter}
                  breadcrumb={NUDGE_COPY.breadcrumb}
                  taskText={NUDGE_COPY.tasks.clientPrep}
                  displayMode="action"
                  completed={checked}
                  progressPct={progressPct}
                  pinned
                  activeControl={f >= 956 && f <= CHECK_F + 8 ? 'checkbox' : null}
                  pressDip={f >= CHECK_F - 2 && f <= CHECK_F + 6 ? 1 : 0}
                />
              </At>

              {/* Architectural Comparison Strip (Data Storytelling: Contrast & Compare) */}
              <div
                style={{
                  position: 'absolute',
                  left: 320,
                  top: 490,
                  width: 1280,
                  display: 'flex',
                  gap: 28,
                  transform: `translateY(${mix(cardIn, 20, 0)}px)`,
                  opacity: Math.min(1, cardIn * 1.4),
                }}
              >
                {/* Bloated Cloud Subscriptions */}
                <div
                  style={{
                    flex: 1,
                    padding: '32px 36px',
                    borderRadius: 18,
                    background: '#11181B',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 20,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18, opacity: 0.78 }}>
                    <Brand name="notion" on="dark" size={28} />
                    <Brand name="asana" on="dark" size={26} />
                    <Brand name="trello" on="dark" size={26} />
                  </div>
                  <div>
                    <div style={{ fontSize: 28, fontWeight: 550, color: '#CBD5E1', letterSpacing: '-0.02em' }}>
                      Cloud workspaces &amp; tabs
                    </div>
                    <div style={{ marginTop: 8, fontSize: 18, color: '#7D8E95' }}>
                      $48–$120 / year · 300+ MB footprint · Buried behind windows
                    </div>
                  </div>
                </div>

                {/* Nudge One-Time Card (shows Dark & Light + Dock anywhere cleanly without strobing the stage) */}
                <div
                  style={{
                    flex: 1,
                    padding: '32px 36px',
                    borderRadius: 18,
                    background: '#101D1B',
                    border: '1.5px solid rgba(16, 185, 129, 0.48)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 20,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 9,
                        background: '#0B1112',
                        border: `1px solid ${BRAND.emerald}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: 18,
                        color: '#FFFFFF',
                      }}
                    >
                      <span>n</span>
                      <span style={{ color: BRAND.emerald }}>.</span>
                    </div>
                    <span style={{ fontSize: 20, fontWeight: 600, color: '#FFFFFF' }}>Nudge</span>
                    <span
                      style={{
                        marginLeft: 'auto',
                        padding: '4px 12px',
                        borderRadius: 999,
                        background: 'rgba(16, 185, 129, 0.16)',
                        color: BRAND.emerald,
                        fontSize: 14,
                        fontWeight: 600,
                      }}
                    >
                      Dark &amp; Light · Dock anywhere
                    </span>
                  </div>
                  <div>
                    <div style={{ fontSize: 28, fontWeight: 600, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                      $9 once · Yours forever
                    </div>
                    <div style={{ marginTop: 8, fontSize: 18, color: '#A3B8B2' }}>
                      3.7 MB native app · One local .md file · Always on top
                    </div>
                  </div>
                </div>
              </div>

              <Pointer
                start={934}
                exitAt={CHECK_F + 32}
                clicks={[CHECK_F]}
                size={38}
                ring={BRAND.emerald}
                keys={[
                  { f: 934, x: 760, y: 240 },
                  { f: 956, x: 572, y: 143, curve: ease.inOut },
                  { f: CHECK_F + 32, x: 572, y: 143 },
                ]}
              />
            </OsDesktopStage>
          </Camera>

          <WeightLine
            text="Own it for $9"
            at={TIMELINE.b6Start - 18}
            times={[TIMELINE.b6Start - 18, TIMELINE.b6Start - 13, TIMELINE.b6Start - 8, TIMELINE.b6Start - 3]}
            size={76}
            weight={550}
            color="#FFFFFF"
            born={BRAND.emerald}
            block={{ index: 3, color: BRAND.emerald, ink: '#FFFFFF', at: CHECK_F }}
            leaveAt={TIMELINE.b6Close}
            x={960}
            y={325}
          />
        </AbsoluteFill>
      ) : (
        /* Beat 6B Finale Lockup (keeps bottom-right 280x100px empty for webpage audio button) */
        <AbsoluteFill
          style={{
            background: '#0B1112',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: fonts.inter,
          }}
        >
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            shapeRendering="geometricPrecision"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            <polygon points="0,680 1920,380 1920,1080 0,1080" fill="#0E1718" />
            <path d="M 0 680 L 1920 380" stroke="rgba(16,185,129,0.14)" strokeWidth="1.2" fill="none" />
            <circle cx="960" cy="520" r="320" stroke="rgba(255,255,255,0.04)" strokeWidth="1" fill="none" />
          </svg>

          <div
            style={{
              position: 'relative',
              zIndex: 5,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: `scale(${mix(wordmarkIn, 1.06, 1.12)})`,
              opacity: Math.min(1, wordmarkIn * 1.4),
            }}
          >
            <NudgeWordmarkLockup dotScale={Math.max(0.2, dotBounce)} />

            <div
              style={{
                marginTop: 28,
                padding: '12px 26px',
                borderRadius: 999,
                background: 'rgba(16, 185, 129, 0.14)',
                border: `1px solid rgba(16, 185, 129, 0.45)`,
                color: '#FFFFFF',
                fontSize: 21,
                fontWeight: 550,
                letterSpacing: '-0.01em',
                opacity: pillIn,
                transform: `translateY(${mix(pillIn, 12, 0)}px)`,
              }}
            >
              Windows &amp; macOS · $9 One-Time
            </div>

            <div
              style={{
                marginTop: 18,
                fontFamily: fonts.mono,
                fontSize: 18,
                color: '#7D9197',
                letterSpacing: '0.03em',
                opacity: pillIn,
              }}
            >
              nudgehud.work
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
