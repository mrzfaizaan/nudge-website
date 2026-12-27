import React from 'react';
import { fonts, mix, mixColor } from '../kit';
import { NUDGE_DARK, NUDGE_LIGHT } from '../brand';
import {
  IconArrowDown,
  IconArrowUp,
  IconCheck,
  IconClose,
  IconEdit,
  IconExpand,
  IconEye,
  IconFile,
  IconGear,
  IconInfo,
  IconPause,
  IconPin,
  IconPlus,
  IconPlay,
} from './NudgeIcons';

export interface NudgeRollState {
  outgoingText: string;
  incomingText: string;
  /** 0..1 progress through barrel roll */
  progress: number;
  dir?: 'next' | 'prev';
}

export interface NudgeBannerProps {
  theme?: 'dark' | 'light';
  width?: number;
  heading: string;
  counter?: string;
  breadcrumb?: string;
  taskText: string;
  inlineLink?: { before: string; linkLabel: string; after?: string };
  displayMode?: 'action' | 'bullet' | 'plain';
  completed?: boolean;
  progressPct?: number;
  pinned?: boolean;
  autoScrollActive?: boolean;
  /** 0 = full banner, 1 = 6px ghost strip */
  ghostProgress?: number;
  roll?: NudgeRollState;
  activeControl?: 'checkbox' | 'next' | 'prev' | 'expand' | 'settings' | 'info' | 'pin' | 'autoscroll' | null;
  pressDip?: number;
  children?: React.ReactNode;
}

export const NudgeBanner: React.FC<NudgeBannerProps> = ({
  theme = 'dark',
  width = 860,
  heading,
  counter,
  breadcrumb,
  taskText,
  inlineLink,
  displayMode = 'action',
  completed = false,
  progressPct = 38,
  pinned = false,
  autoScrollActive = false,
  ghostProgress = 0,
  roll,
  activeControl = null,
  pressDip = 0,
  children,
}) => {
  const t = theme === 'dark' ? NUDGE_DARK : NUDGE_LIGHT;
  const g = Math.max(0, Math.min(1, ghostProgress));

  // Real styles.css banner geometry scaled cleanly for 1080p legibility (1.48x proportional scale)
  const fullHeight = 148;
  const ghostHeight = 8;
  const currentHeight = mix(g, fullHeight, ghostHeight);
  const contentOpacity = g < 0.55 ? 1 - g / 0.55 : 0;
  const radius = mix(g, 28, 4);
  const bgBlend = g > 0.4 ? mixColor(t.bgBanner, t.accent, Math.min(1, (g - 0.4) / 0.6) * 0.72) : t.bgBanner;
  const shellOpacity = mix(g, 1, 0.72);

  const iconHoverStyle = (name: NudgeBannerProps['activeControl']): React.CSSProperties => {
    const active = activeControl === name;
    return {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 30,
      height: 30,
      borderRadius: 6,
      color: active ? t.textMain : t.textSecondary,
      background: active ? t.bgActive : 'transparent',
      transform: active && pressDip > 0 ? `scale(${1 - 0.08 * pressDip})` : undefined,
    };
  };

  const renderTaskLabel = (txt: string, isDone: boolean) => {
    if (inlineLink && !roll) {
      return (
        <span>
          {inlineLink.before}
          <span
            style={{
              color: t.accent,
              textDecoration: 'underline',
              textUnderlineOffset: 4,
            }}
          >
            {inlineLink.linkLabel}
          </span>
          {inlineLink.after ?? ''}
        </span>
      );
    }
    return (
      <span
        style={{
          textDecoration: isDone ? 'line-through' : 'none',
          opacity: isDone ? 0.5 : 1,
          display: 'inline-block',
          transform: isDone ? 'translateX(6px)' : 'none',
        }}
      >
        {txt}
      </span>
    );
  };

  const renderTaskBody = () => {
    if (!roll) {
      return renderTaskLabel(taskText, completed);
    }
    const p = Math.max(0, Math.min(1, roll.progress));
    const sign = roll.dir === 'prev' ? -1 : 1;
    // Matches styles.css rollOutUp (0..0.48) -> rollInUp (0.48..1)
    if (p < 0.48) {
      const k = p / 0.48;
      return (
        <span
          style={{
            display: 'inline-block',
            transform: `translateY(${-sign * k * 105}%)`,
            opacity: 1 - k,
          }}
        >
          {renderTaskLabel(roll.outgoingText, completed)}
        </span>
      );
    }
    const k = (p - 0.48) / 0.52;
    const easeOut = 1 - Math.pow(1 - k, 3);
    return (
      <span
        style={{
          display: 'inline-block',
          transform: `translateY(${sign * (1 - easeOut) * 105}%)`,
          opacity: easeOut,
        }}
      >
        {renderTaskLabel(roll.incomingText, false)}
      </span>
    );
  };

  return (
    <div style={{ width, fontFamily: fonts.inter, position: 'relative' }}>
      {/* Main Banner Container (.banner-container) */}
      <div
        style={{
          width: '100%',
          height: currentHeight,
          position: 'relative',
          overflow: 'hidden',
          background: bgBlend,
          color: t.textMain,
          border: `1px solid ${mixColor(t.borderSubtle, t.accent, g * 0.5)}`,
          borderTop: 'none',
          borderRadius: `0 0 ${radius}px ${radius}px`,
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          boxShadow: t.shadow,
          padding: g > 0.5 ? '0 32px' : '11px 32px 14px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          opacity: shellOpacity,
        }}
      >
        {contentOpacity > 0.01 && (
          <div style={{ opacity: contentOpacity, display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
            {/* .top-row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '2px 6px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', minWidth: 0, flex: 1 }}>
                <span
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    letterSpacing: '0.5px',
                    textTransform: 'uppercase',
                    color: t.textMain,
                    opacity: 0.92,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {heading}
                </span>
                {counter && (
                  <span
                    style={{
                      marginLeft: 14,
                      fontSize: 14,
                      fontWeight: 500,
                      color: t.textSecondary,
                      opacity: 0.82,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {counter}
                  </span>
                )}
              </div>

              {/* .icon-row */}
              <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                <div style={iconHoverStyle(null)}><IconPlus size={16} color={t.textSecondary} /></div>
                <div style={{ ...iconHoverStyle(null), marginLeft: 3 }}><IconFile size={15} color={t.textSecondary} /></div>
                <div style={{ ...iconHoverStyle(null), marginLeft: 3 }}><IconEdit size={15} color={t.textSecondary} /></div>
                <div style={{ ...iconHoverStyle('autoscroll'), marginLeft: 3 }}>
                  {autoScrollActive ? <IconPause size={14} color={t.accent} /> : <IconPlay size={14} color={t.textSecondary} />}
                </div>
                <div style={{ ...iconHoverStyle('pin'), marginLeft: 3 }}>
                  {pinned ? <IconEye size={16} color={t.textPrimary} /> : <IconPin size={15} color={t.textSecondary} />}
                </div>
                <div style={{ ...iconHoverStyle('settings'), marginLeft: 3 }}>
                  <IconGear size={15} color={activeControl === 'settings' ? t.accent : t.textSecondary} />
                </div>
                <div style={{ ...iconHoverStyle('info'), marginLeft: 3 }}>
                  <IconInfo size={15} color={activeControl === 'info' ? t.accent : t.textSecondary} />
                </div>
                <div style={{ ...iconHoverStyle(null), marginLeft: 3 }}><IconClose size={14} color={t.textSecondary} /></div>
              </div>
            </div>

            {/* .content-row */}
            <div style={{ display: 'flex', flexDirection: 'column', padding: '0 6px' }}>
              {breadcrumb && (
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 13,
                      fontWeight: 700,
                      color: t.accent,
                      background: t.completeBg,
                      padding: '1px 6px',
                      borderRadius: 4,
                      marginRight: 8,
                      lineHeight: 1.35,
                    }}
                  >
                    ↳
                  </span>
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 500,
                      color: t.textSecondary,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {breadcrumb}
                  </span>
                </div>
              )}

              {/* #main-task-row */}
              <div style={{ display: 'flex', alignItems: 'center', minHeight: 38 }}>
                {displayMode === 'action' && (
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 6,
                      border: `2px solid ${completed ? t.complete : activeControl === 'checkbox' ? t.textPrimary : t.textMuted}`,
                      background: completed ? t.complete : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 14,
                      flexShrink: 0,
                      transform: activeControl === 'checkbox' && pressDip > 0 ? `scale(${1 - 0.12 * pressDip})` : 'scale(1)',
                    }}
                  >
                    {completed && <IconCheck size={17} color="#ffffff" />}
                  </div>
                )}

                {displayMode === 'bullet' && (
                  <div
                    style={{
                      width: 24,
                      height: 28,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 10,
                      flexShrink: 0,
                      fontSize: 22,
                      color: t.textSecondary,
                    }}
                  >
                    •
                  </div>
                )}

                {/* #task-text with barrel-roll clip */}
                <div
                  style={{
                    flex: 1,
                    minWidth: 0,
                    overflow: 'hidden',
                    fontSize: 24,
                    fontWeight: 500,
                    color: t.textPrimary,
                    lineHeight: 1.3,
                    whiteSpace: 'nowrap',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {renderTaskBody()}
                </div>

                {/* .nav-arrows + #btn-expand */}
                <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0, marginLeft: 14 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div
                      style={{
                        width: 28,
                        height: 20,
                        borderRadius: 4,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: activeControl === 'prev' ? t.bgActive : 'transparent',
                      }}
                    >
                      <IconArrowUp size={13} color={activeControl === 'prev' ? t.textPrimary : t.textMuted} />
                    </div>
                    <div
                      style={{
                        width: 28,
                        height: 20,
                        borderRadius: 4,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: activeControl === 'next' ? t.bgActive : 'transparent',
                        transform: activeControl === 'next' && pressDip > 0 ? `scale(${1 - 0.1 * pressDip})` : undefined,
                      }}
                    >
                      <IconArrowDown size={13} color={activeControl === 'next' ? t.textPrimary : t.textMuted} />
                    </div>
                  </div>

                  <div
                    style={{
                      width: 36,
                      height: 32,
                      marginLeft: 6,
                      borderRadius: 6,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: activeControl === 'expand' ? t.bgActive : 'transparent',
                      transform: activeControl === 'expand' && pressDip > 0 ? `scale(${1 - 0.1 * pressDip})` : undefined,
                    }}
                  >
                    <IconExpand size={19} color={activeControl === 'expand' ? t.accent : t.textMuted} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* #progress-container / #progress-fill */}
        {g < 0.7 && (
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              height: 4,
              background: t.progressBg,
              opacity: contentOpacity,
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${Math.max(0, Math.min(100, progressPct))}%`,
                background: t.progressFill,
                borderRadius: '0 4px 4px 0',
              }}
            />
          </div>
        )}
      </div>

      {/* Attached Sub-View (Expanded / Settings / Info) */}
      {children && g < 0.2 && <div style={{ marginTop: 3 }}>{children}</div>}
    </div>
  );
};
