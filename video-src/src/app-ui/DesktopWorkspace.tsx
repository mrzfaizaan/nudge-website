import React from 'react';
import { fonts } from '../kit';
import { BRAND } from '../brand';

export interface CodeEditorPaneProps {
  filename: string;
  theme?: 'dark' | 'light';
  width?: number;
  height?: number;
  lines: Array<{ num: number; text: React.ReactNode; active?: boolean }>;
}

export const CodeEditorPane: React.FC<CodeEditorPaneProps> = ({
  filename,
  theme = 'dark',
  width = 1280,
  height = 760,
  lines,
}) => {
  const isDark = theme === 'dark';
  const bg = isDark ? '#111117' : '#FFFFFF';
  const headerBg = isDark ? '#171720' : '#ECEEF2';
  const border = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.09)';
  const fg = isDark ? '#E4E4EC' : '#1A1A2E';
  const muted = isDark ? '#5A5A72' : '#9090A8';

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 16,
        background: bg,
        border: `1px solid ${border}`,
        boxShadow: isDark ? '0 24px 70px rgba(0,0,0,0.6)' : '0 18px 50px rgba(0,0,0,0.08)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: fonts.inter,
      }}
    >
      {/* Window title bar */}
      <div
        style={{
          height: 44,
          background: headerBg,
          borderBottom: `1px solid ${border}`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#EF4444', opacity: 0.75 }} />
          <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#F59E0B', opacity: 0.75, marginLeft: 8 }} />
          <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#10B981', opacity: 0.75, marginLeft: 8 }} />
        </div>
        <div
          style={{
            marginLeft: 20,
            padding: '6px 16px',
            borderRadius: 8,
            background: bg,
            fontFamily: fonts.mono,
            fontSize: 15,
            fontWeight: 500,
            color: fg,
          }}
        >
          {filename}
        </div>
      </div>

      {/* Editor lines */}
      <div
        style={{
          flex: 1,
          padding: '22px 26px',
          fontFamily: fonts.mono,
          fontSize: 21,
          lineHeight: 1.7,
          color: fg,
        }}
      >
        {lines.map((l) => (
          <div
            key={l.num}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '2px 10px',
              borderRadius: 6,
              background: l.active ? (isDark ? 'rgba(16,185,129,0.08)' : 'rgba(16,185,129,0.07)') : 'transparent',
            }}
          >
            <span style={{ width: 42, color: muted, fontSize: 16, flexShrink: 0, userSelect: 'none' }}>{l.num}</span>
            <span style={{ whiteSpace: 'pre' }}>{l.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const BloatedCloudTodoWindow: React.FC<{ width?: number; height?: number }> = ({
  width = 1120,
  height = 680,
}) => (
  <div
    style={{
      width,
      height,
      borderRadius: 16,
      background: '#16161E',
      border: '1px solid rgba(255,255,255,0.12)',
      boxShadow: '0 28px 80px rgba(0,0,0,0.75)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: fonts.inter,
      color: '#D4D4DF',
    }}
  >
    {/* Cluttered Browser / Electron Tabs */}
    <div
      style={{
        height: 46,
        background: '#20202C',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
      }}
    >
      <div style={{ padding: '6px 14px', borderRadius: 6, background: '#2A2A39', fontSize: 14, color: '#fff', fontWeight: 500 }}>
        Tasks · Workspace (24 unread)
      </div>
      <div style={{ padding: '6px 14px', marginLeft: 8, borderRadius: 6, fontSize: 14, color: '#7A7A92' }}>
        Syncing...
      </div>
      <div style={{ padding: '6px 14px', marginLeft: 8, borderRadius: 6, fontSize: 14, color: '#7A7A92' }}>
        Integrations (12)
      </div>
      <div style={{ marginLeft: 'auto', fontFamily: fonts.mono, fontSize: 13, color: '#F59E0B', background: 'rgba(245,158,11,0.12)', padding: '4px 10px', borderRadius: 6 }}>
        387 MB install
      </div>
    </div>

    <div style={{ flex: 1, display: 'flex' }}>
      {/* Heavy sidebar */}
      <div style={{ width: 230, background: '#1B1B25', borderRight: '1px solid rgba(255,255,255,0.06)', padding: 18 }}>
        {['Inbox (19)', 'Today (8)', 'Upcoming', 'Filters & Labels', 'Team Boards', 'Analytics', 'Billing ($48/yr)'].map((item, i) => (
          <div
            key={item}
            style={{
              padding: '9px 12px',
              borderRadius: 6,
              marginBottom: 4,
              fontSize: 15,
              background: i === 1 ? 'rgba(255,255,255,0.07)' : 'transparent',
              color: i === 1 ? '#fff' : '#808098',
            }}
          >
            {item}
          </div>
        ))}
      </div>

      {/* Main noisy list */}
      <div style={{ flex: 1, padding: 26 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <span style={{ fontSize: 22, fontWeight: 600, color: '#fff' }}>Today &middot; 8 overdue</span>
          <span style={{ fontSize: 13, padding: '5px 12px', borderRadius: 6, background: 'rgba(239,68,68,0.15)', color: '#F87171' }}>
            3 notifications
          </span>
        </div>
        {[
          'Finalize Q3 pitch deck before 3 pm',
          'Update team workspace permission tags',
          'Confirm quarterly offsite dates with Maya',
          'Respond to client feedback thread',
          'Renew workspace seat plan before Friday',
        ].map((row, idx) => (
          <div
            key={row}
            style={{
              padding: '14px 16px',
              borderRadius: 10,
              background: idx === 0 ? 'rgba(255,255,255,0.05)' : '#1C1C26',
              border: '1px solid rgba(255,255,255,0.06)',
              marginBottom: 10,
              fontSize: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span>{row}</span>
            <span style={{ fontSize: 12, color: '#6E6E88' }}>{idx === 0 ? 'Today' : 'Sync'}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const SlideDeckWindow: React.FC<{
  theme?: 'dark' | 'light';
  width?: number;
  height?: number;
  title?: string;
}> = ({
  theme = 'dark',
  width = 1120,
  height = 680,
  title = 'Q3_Launch_Deck.slides',
}) => {
  const isDark = theme === 'dark';
  const bg = isDark ? '#12161A' : '#FFFFFF';
  const headerBg = isDark ? '#171D22' : '#EEF2F5';
  const border = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.10)';
  const fg = isDark ? '#E8EFF2' : '#131D24';
  const muted = isDark ? '#7E9099' : '#64748B';
  const slideBg = isDark ? '#161D22' : '#F8FAFC';

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 16,
        background: bg,
        border: `1px solid ${border}`,
        boxShadow: isDark ? '0 26px 76px rgba(0,0,0,0.62)' : '0 20px 54px rgba(15,23,42,0.10)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: fonts.inter,
      }}
    >
      <div
        style={{
          height: 44,
          background: headerBg,
          borderBottom: `1px solid ${border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#EF4444', opacity: 0.8 }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#F59E0B', opacity: 0.8, marginLeft: 8 }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#10B981', opacity: 0.8, marginLeft: 8 }} />
          <span style={{ marginLeft: 18, fontSize: 14, fontWeight: 500, color: fg }}>{title}</span>
        </div>
        <span style={{ fontSize: 12, color: muted, fontWeight: 500 }}>Slide 1 of 8 · Edited just now</span>
      </div>

      <div style={{ flex: 1, display: 'flex', padding: 24, gap: 20, boxSizing: 'border-box' }}>
        {/* Left slide thumbnails */}
        <div style={{ width: 170, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              style={{
                height: 92,
                borderRadius: 10,
                background: slideBg,
                border: n === 1 ? `1.5px solid ${BRAND.emerald}` : `1px solid ${border}`,
                padding: 10,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 600, color: n === 1 ? BRAND.emerald : muted }}>0{n}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <div style={{ width: '75%', height: 6, borderRadius: 3, background: isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.14)' }} />
                <div style={{ width: '50%', height: 5, borderRadius: 3, background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)' }} />
              </div>
            </div>
          ))}
        </div>

        {/* Main slide canvas */}
        <div
          style={{
            flex: 1,
            borderRadius: 12,
            background: slideBg,
            border: `1px solid ${border}`,
            padding: '42px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxSizing: 'border-box',
          }}
        >
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: BRAND.emerald, letterSpacing: '0.04em', marginBottom: 12 }}>
              Q3 LAUNCH BRIEF
            </div>
            <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.025em', color: fg, lineHeight: 1.15 }}>
              Focus without the extra tabs.
            </div>
            <div style={{ marginTop: 14, fontSize: 17, color: muted, maxWidth: 540, lineHeight: 1.5 }}>
              Keep deliverables visible at the top of the screen while reviewing slides, notes, and client timelines.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 16 }}>
            {[
              { label: 'Milestones hit', val: '94%' },
              { label: 'Review cycle', val: '2 days' },
              { label: 'Next milestone', val: 'Friday' },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  flex: 1,
                  padding: '16px 18px',
                  borderRadius: 10,
                  background: isDark ? 'rgba(255,255,255,0.03)' : '#FFFFFF',
                  border: `1px solid ${border}`,
                }}
              >
                <div style={{ fontSize: 12, color: muted, marginBottom: 6 }}>{stat.label}</div>
                <div style={{ fontSize: 24, fontWeight: 600, color: fg, fontVariantNumeric: 'tabular-nums' }}>{stat.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const NudgeWordmarkLockup: React.FC<{ dotScale?: number }> = ({ dotScale = 1 }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'baseline',
      fontFamily: fonts.inter,
      fontSize: 124,
      fontWeight: 700,
      letterSpacing: '-0.03em',
      lineHeight: 1,
      color: '#FFFFFF',
    }}
  >
    <span>nudge</span>
    <span
      style={{
        color: BRAND.emerald,
        display: 'inline-block',
        transform: `scale(${dotScale})`,
      }}
    >
      .
    </span>
  </div>
);
