import React from 'react';
import { Brand, fonts } from '../kit';
import { BRAND } from '../brand';

export interface OsDesktopStageProps {
  width?: number;
  height?: number;
  theme?: 'dark' | 'light';
  activeApp?: string;
  activeFile?: string;
  showDock?: boolean;
  compact?: boolean;
  timeLabel?: string;
  children?: React.ReactNode;
}

const DOCK_APPS: Array<{ id: string; brand?: string; label: string; active?: boolean }> = [
  { id: 'chrome', brand: 'google-chrome', label: 'Browser' },
  { id: 'slides', brand: 'google-slides', label: 'Slides', active: true },
  { id: 'figma', brand: 'figma', label: 'Figma' },
  { id: 'slack', brand: 'slack', label: 'Slack' },
  { id: 'obsidian', brand: 'obsidian', label: 'Notes' },
  { id: 'calendar', brand: 'google-calendar', label: 'Calendar' },
];

export const OsDesktopStage: React.FC<OsDesktopStageProps> = ({
  width = 1920,
  height = 1080,
  theme = 'dark',
  activeApp = 'Nudge',
  activeFile = 'today.md',
  showDock = true,
  compact = false,
  timeLabel = 'Tue 9:41 AM',
  children,
}) => {
  const isDark = theme === 'dark';

  const ground = isDark ? '#0B1112' : '#E8EEF0';
  const plane1 = isDark ? '#0E1718' : '#DFE7EA';
  const plane2 = isDark ? '#111E20' : '#D5E0E4';
  const plane3 = isDark ? '#142525' : '#CAD8DD';
  const strokeAccent = isDark ? 'rgba(16, 185, 129, 0.14)' : 'rgba(16, 185, 129, 0.22)';
  const strokeHair = isDark ? 'rgba(255, 255, 255, 0.045)' : 'rgba(15, 23, 42, 0.055)';

  const menuH = compact ? 30 : 34;
  const menuBg = isDark ? 'rgba(11, 16, 18, 0.92)' : 'rgba(246, 249, 251, 0.92)';
  const menuBorder = isDark ? 'rgba(255, 255, 255, 0.09)' : 'rgba(15, 23, 42, 0.09)';
  const menuFg = isDark ? '#E8EFF0' : '#131D24';
  const menuMuted = isDark ? '#8B9BA0' : '#5E707A';

  const dockBg = isDark ? 'rgba(15, 22, 24, 0.90)' : 'rgba(246, 249, 251, 0.90)';
  const dockBorder = isDark ? 'rgba(255, 255, 255, 0.11)' : 'rgba(15, 23, 42, 0.10)';
  const tileBg = isDark ? '#182426' : '#FFFFFF';
  const iconSize = compact ? 22 : 26;
  const tileSize = compact ? 36 : 42;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        background: ground,
        fontFamily: fonts.inter,
      }}
    >
      {/* Architectural matte geometric desktop wallpaper (hard-edged vector planes, zero Gaussian fog) */}
      <svg
        width={width}
        height={height}
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="geometricPrecision"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <rect width="1920" height="1080" fill={ground} />
        <polygon points="0,420 1920,180 1920,1080 0,1080" fill={plane1} />
        <polygon points="480,1080 1920,440 1920,1080" fill={plane2} />
        <polygon points="0,780 1120,1080 0,1080" fill={plane3} />

        {/* Architectural horizon contour lines */}
        <path d="M 0 420 L 1920 180" stroke={strokeHair} strokeWidth="1.5" fill="none" />
        <path d="M 480 1080 L 1920 440" stroke={strokeHair} strokeWidth="1.5" fill="none" />
        <path d="M 0 640 C 560 560, 1280 510, 1920 340" stroke={strokeAccent} strokeWidth="1.5" fill="none" />
        <path d="M 240 1080 C 780 860, 1340 720, 1920 620" stroke={strokeAccent} strokeWidth="1" fill="none" />

        {/* Subtle geometric circle arc */}
        <circle cx="1540" cy="240" r="340" stroke={strokeHair} strokeWidth="1" fill="none" />
        <circle cx="1540" cy="240" r="220" stroke={strokeAccent} strokeWidth="1" fill="none" />
      </svg>

      {/* Top OS Menu Bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: menuH,
          background: menuBg,
          borderBottom: `1px solid ${menuBorder}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: compact ? '0 16px' : '0 22px',
          zIndex: 50,
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: compact ? 14 : 18 }}>
          <Brand name="apple" on={isDark ? 'dark' : 'light'} size={compact ? 13 : 14} />
          <span style={{ fontSize: compact ? 12 : 13, fontWeight: 700, color: menuFg, letterSpacing: '-0.01em' }}>
            {activeApp}
          </span>
          {['File', 'Edit', 'View', 'Window'].map((item) => (
            <span key={item} style={{ fontSize: compact ? 12 : 13, fontWeight: 450, color: menuMuted }}>
              {item}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {activeFile && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: BRAND.emerald,
                }}
              />
              <span style={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 500, color: menuMuted }}>
                {activeFile}
              </span>
            </div>
          )}
          <span style={{ fontSize: compact ? 12 : 13, fontWeight: 500, color: menuFg, fontVariantNumeric: 'tabular-nums' }}>
            {timeLabel}
          </span>
        </div>
      </div>

      {/* Desktop Stage Content */}
      <div style={{ position: 'relative', width: '100%', height: '100%', zIndex: 10 }}>
        {children}
      </div>

      {/* Floating OS Dock */}
      {showDock && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: compact ? 14 : 20,
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: compact ? 8 : 11,
            padding: compact ? '7px 12px' : '9px 15px',
            borderRadius: compact ? 16 : 20,
            background: dockBg,
            border: `1px solid ${dockBorder}`,
            boxShadow: isDark ? '0 18px 42px rgba(0, 0, 0, 0.55)' : '0 14px 36px rgba(15, 23, 42, 0.12)',
            zIndex: 45,
          }}
        >
          {/* Nudge Active Dock Icon */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            <div
              style={{
                width: tileSize,
                height: tileSize,
                borderRadius: 11,
                background: '#0F1518',
                border: `1px solid rgba(16, 185, 129, 0.45)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: fonts.inter,
                fontWeight: 800,
                fontSize: compact ? 18 : 21,
                letterSpacing: '-0.04em',
                color: '#FFFFFF',
              }}
            >
              <span>n</span>
              <span style={{ color: BRAND.emerald }}>.</span>
            </div>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: BRAND.emerald }} />
          </div>

          <div style={{ width: 1, height: tileSize * 0.65, background: dockBorder, margin: '0 2px' }} />

          {DOCK_APPS.map((app) => (
            <div key={app.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
              <div
                style={{
                  width: tileSize,
                  height: tileSize,
                  borderRadius: 11,
                  background: tileBg,
                  border: `1px solid ${dockBorder}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Brand name={app.brand!} on={isDark ? 'dark' : 'light'} size={iconSize} />
              </div>
              <span
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: '50%',
                  background: app.active ? (isDark ? 'rgba(255,255,255,0.65)' : 'rgba(15,23,42,0.55)') : 'transparent',
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
