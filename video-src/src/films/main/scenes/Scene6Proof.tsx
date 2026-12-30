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
  const CHECK_F = 886;
  const NO_CLOUD_BEAT = 947;

  // 6A: Live check-off -> bloat comparison -> immediate No-Cloud / Plain Markdown reinforcement
  const beforeCounts = getTaskCountState(4, 8);
  const afterCounts = getTaskCountState(5, 8);
  const checked = f >= CHECK_F;
  const pctClimb = at(f, CHECK_F, 20, ease.out);
  const progressPct = checked ? mix(pctClimb, beforeCounts.progressPct, afterCounts.progressPct) : beforeCounts.progressPct;
  const counter = checked ? afterCounts.counter : beforeCounts.counter;

  const idleRaw = live(f, { start: TIMELINE.b6Start, drift: 5, push: 0.015, roll: 0.04, seed: 6, fps: 30 });
  const idleW = at(f, TIMELINE.b6Start, 12, ease.out) * (1 - at(f, TIMELINE.b6Close - 12, 12, ease.inOut));
  const proofPush = at(f, TIMELINE.b6Start, TIMELINE.b6Close - TIMELINE.b6Start, ease.inOut);
  const camZoom = mix(proofPush, 1.0, 1.055) * (1 + Math.max(0, idleRaw.scale - 1) * idleW);
  const camY = Math.min(-540 * (1 - 1 / camZoom), mix(proofPush, 0, -14) + idleRaw.y * idleW * 0.35);

  const cardLeftIn = approach(f, TIMELINE.b6Start - 4, 4.5);
  const cardRightIn = f >= CHECK_F - 4 ? approach(f, CHECK_F - 4, 4.5) : 0;
  const noCloudIn = f >= NO_CLOUD_BEAT ? approach(f, NO_CLOUD_BEAT, 4.8) : 0;

  // 6B: Finale Lockup (arrives cleanly on Beat 88 at b6Close=1042 and breathes gently to 1140)
  const wordmarkIn = approach(f, TIMELINE.b6Close, 4.5);
  const closeGlide = at(f, TIMELINE.b6Close, TIMELINE.total - TIMELINE.b6Close, ease.out);
  const dotBounce =
    f >= TIMELINE.b6Close + 10
      ? 1 + 0.32 * spring({ frame: f - (TIMELINE.b6Close + 10), fps, config: { stiffness: 320, damping: 14 } }) * (1 - at(f, TIMELINE.b6Close + 16, 14, ease.out))
      : 0.2;
  const pillIn = at(f, TIMELINE.b6Close + 12, 14, ease.out);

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
                  activeControl={f >= 874 && f <= CHECK_F + 8 ? 'checkbox' : null}
                  pressDip={f >= CHECK_F - 2 && f <= CHECK_F + 6 ? 1 : 0}
                />
              </At>

              {/* Architectural Comparison Strip (Data Storytelling: Bloat Contrast -> Offline Markdown Trust) */}
              <div
                style={{
                  position: 'absolute',
                  left: 320,
                  top: 425,
                  width: 1280,
                  display: 'flex',
                  gap: 28,
                }}
              >
                {/* Bloated Cloud Subscriptions */}
                <div
                  style={{
                    flex: 1,
                    padding: '30px 34px',
                    borderRadius: 18,
                    background: '#11181B',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 18,
                    transform: `translateY(${mix(cardLeftIn, 20, 0)}px)`,
                    opacity: Math.min(1, cardLeftIn * 1.4) * mix(noCloudIn, 1, 0.56),
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18, opacity: 0.78 }}>
                    <Brand name="notion" on="dark" size={28} />
                    <Brand name="asana" on="dark" size={26} />
                    <Brand name="trello" on="dark" size={26} />
                  </div>
                  <div>
                    <div style={{ fontSize: 27, fontWeight: 550, color: '#CBD5E1', letterSpacing: '-0.02em' }}>
                      Cloud workspaces &amp; tabs
                    </div>
                    <div style={{ marginTop: 8, fontSize: 18, color: '#7D8E95' }}>
                      $48–$120 / year · 300+ MB · Cloud accounts &amp; sync
                    </div>
                  </div>
                </div>

                {/* Nudge Offline Plain-Markdown Card */}
                <div
                  style={{
                    flex: 1,
                    padding: '30px 34px',
                    borderRadius: 18,
                    background: '#101D1B',
                    border: `1.5px solid rgba(16, 185, 129, ${mix(noCloudIn, 0.45, 0.85)})`,
                    boxShadow: noCloudIn > 0.05 ? `0 0 36px rgba(16, 185, 129, ${noCloudIn * 0.16})` : undefined,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 18,
                    transform: `translateY(${mix(cardRightIn, 24, 0)}px)`,
                    opacity: Math.min(1, cardRightIn * 1.4),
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
                      7-Day Trial · $9 Once
                    </span>
                  </div>
                  <div>
                    <div style={{ fontSize: 27, fontWeight: 600, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                      No cloud · Offline plain .md
                    </div>
                    <div style={{ marginTop: 8, fontSize: 18, color: '#A3B8B2' }}>
                      3.7 MB native app · Zero accounts · Stays on your drive
                    </div>
                  </div>
                </div>
              </div>

              {/* Immediate Post-Comparison Trust Pill Strip (arrives at NO_CLOUD_BEAT=947) */}
              {f >= NO_CLOUD_BEAT && (
                <div
                  style={{
                    position: 'absolute',
                    left: 320,
                    top: 688,
                    width: 1280,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 14,
                    opacity: Math.min(1, noCloudIn * 1.4),
                    transform: `translateY(${mix(noCloudIn, 12, 0)}px)`,
                  }}
                >
                  {['100% Offline .md', 'No Cloud Sync', 'No Accounts', 'Dark & Light · Dock Anywhere'].map((badge) => (
                    <div
                      key={badge}
                      style={{
                        padding: '8px 18px',
                        borderRadius: 999,
                        background: 'rgba(16, 185, 129, 0.12)',
                        border: '1px solid rgba(16, 185, 129, 0.36)',
                        color: '#D1FAE5',
                        fontSize: 16,
                        fontWeight: 550,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {badge}
                    </div>
                  ))}
                </div>
              )}

              <Pointer
                start={856}
                exitAt={CHECK_F + 30}
                clicks={[CHECK_F]}
                size={38}
                ring={BRAND.emerald}
                keys={[
                  { f: 856, x: 760, y: 240 },
                  { f: 874, x: 572, y: 143, curve: ease.inOut },
                  { f: CHECK_F + 30, x: 572, y: 143 },
                ]}
              />
            </OsDesktopStage>
          </Camera>

          <WeightLine
            text="Ditch cloud bloat"
            at={TIMELINE.b6Start - 10}
            times={[TIMELINE.b6Start - 10, TIMELINE.b6Start - 6, TIMELINE.b6Start - 2]}
            size={72}
            weight={550}
            color="#FFFFFF"
            born={BRAND.emerald}
            leaveAt={NO_CLOUD_BEAT}
            leave={8}
            x={960}
            y={305}
          />
          <WeightLine
            text="No cloud. Plain Markdown."
            at={NO_CLOUD_BEAT}
            times={[NO_CLOUD_BEAT, NO_CLOUD_BEAT, NO_CLOUD_BEAT + 6, NO_CLOUD_BEAT + 10]}
            size={70}
            weight={550}
            color="#FFFFFF"
            born={BRAND.emerald}
            block={{ index: 3, color: BRAND.emerald, ink: '#FFFFFF', at: NO_CLOUD_BEAT + 10 }}
            leaveAt={TIMELINE.b6Close}
            leave={0}
            x={960}
            y={305}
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
            <circle cx="960" cy="520" r={mix(closeGlide, 316, 330)} stroke="rgba(255,255,255,0.04)" strokeWidth="1" fill="none" />
          </svg>

          <div
            style={{
              position: 'relative',
              zIndex: 5,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: `scale(${mix(wordmarkIn, 1.04, 1.08) + closeGlide * 0.035})`,
              opacity: Math.min(1, wordmarkIn * 1.4),
            }}
          >
            <NudgeWordmarkLockup dotScale={Math.max(0.2, dotBounce)} />

            <div
              style={{
                marginTop: 28,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                opacity: pillIn,
                transform: `translateY(${mix(pillIn, 12, 0)}px)`,
              }}
            >
              <div
                style={{
                  padding: '12px 24px',
                  borderRadius: 999,
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1.5px solid rgba(16, 185, 129, 0.55)',
                  color: '#ECFDF5',
                  fontSize: 21,
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                }}
              >
                7-Day Free Trial
              </div>
              <div
                style={{
                  padding: '12px 26px',
                  borderRadius: 999,
                  background: BRAND.emerald,
                  color: '#05120E',
                  fontSize: 21,
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  boxShadow: '0 0 28px rgba(16, 185, 129, 0.28)',
                }}
              >
                $9 One-Time · Own Forever
              </div>
            </div>

            <div
              style={{
                marginTop: 20,
                fontFamily: fonts.mono,
                fontSize: 18,
                color: '#8CA0A6',
                letterSpacing: '0.03em',
                opacity: pillIn,
              }}
            >
              Windows &amp; macOS · 14-day refund · nudgehud.work
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
