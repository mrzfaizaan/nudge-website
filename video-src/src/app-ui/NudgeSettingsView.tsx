import React from 'react';
import { fonts } from '../kit';
import { NUDGE_DARK, NUDGE_LIGHT } from '../brand';
import { IconDockCenter, IconDockLeft, IconDockRight } from './NudgeIcons';

export interface NudgeSettingsViewProps {
  theme?: 'dark' | 'light';
  selectedThemeOption?: 'system' | 'dark' | 'light';
  selectedPosition?: 'top-left' | 'top-center' | 'top-right';
  opacityPct?: number;
  widthPct?: number;
  openProgress?: number;
}

export const NudgeSettingsView: React.FC<NudgeSettingsViewProps> = ({
  theme = 'dark',
  selectedThemeOption = 'dark',
  selectedPosition = 'top-center',
  opacityPct = 85,
  widthPct = 35,
  openProgress = 1,
}) => {
  const t = theme === 'dark' ? NUDGE_DARK : NUDGE_LIGHT;
  const p = Math.max(0, Math.min(1, openProgress));

  const segBtn = (label: string, active: boolean): React.CSSProperties => ({
    flex: 1,
    padding: '7px 10px',
    textAlign: 'center',
    fontSize: 15,
    fontWeight: active ? 600 : 450,
    color: active ? t.accent : t.textSecondary,
    boxShadow: active ? `inset 0 -2.5px 0 ${t.accent}` : 'none',
    borderRight: `1px solid ${t.border}`,
  });

  const labelStyle: React.CSSProperties = {
    fontSize: 13,
    fontWeight: 700,
    textTransform: 'uppercase',
    color: t.textMuted,
    letterSpacing: '0.5px',
    marginBottom: 6,
  };

  return (
    <div
      style={{
        width: '100%',
        fontFamily: fonts.inter,
        background: t.bgExpanded,
        color: t.textMain,
        border: `1px solid ${t.borderSubtle}`,
        borderTop: 'none',
        borderRadius: '0 0 22px 22px',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        boxShadow: t.shadow,
        padding: '16px 20px',
        boxSizing: 'border-box',
        maxHeight: 460 * p,
        opacity: Math.min(1, p * 1.4),
        overflow: 'hidden',
      }}
    >
      {/* Theme */}
      <div style={{ paddingBottom: 12, borderBottom: `1px solid ${t.border}` }}>
        <div style={labelStyle}>Theme</div>
        <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: `1px solid ${t.border}` }}>
          <div style={segBtn('System', selectedThemeOption === 'system')}>System</div>
          <div style={segBtn('Dark', selectedThemeOption === 'dark')}>Dark</div>
          <div style={{ ...segBtn('Light', selectedThemeOption === 'light'), borderRight: 'none' }}>Light</div>
        </div>
      </div>

      {/* Position + Monitor row */}
      <div style={{ display: 'flex', padding: '12px 0', borderBottom: `1px solid ${t.border}` }}>
        <div style={{ flex: 1 }}>
          <div style={labelStyle}>Position</div>
          <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: `1px solid ${t.border}` }}>
            <div style={{ ...segBtn('Left', selectedPosition === 'top-left'), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <IconDockLeft size={14} />
              <span>Left</span>
            </div>
            <div style={{ ...segBtn('Center', selectedPosition === 'top-center'), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <IconDockCenter size={14} />
              <span>Center</span>
            </div>
            <div style={{ ...segBtn('Right', selectedPosition === 'top-right'), borderRight: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <IconDockRight size={14} />
              <span>Right</span>
            </div>
          </div>
        </div>
        <div style={{ width: 16 }} />
        <div style={{ width: 170 }}>
          <div style={labelStyle}>Display</div>
          <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: `1px solid ${t.border}` }}>
            <div style={segBtn('1', true)}>1</div>
            <div style={{ ...segBtn('2', false), borderRight: 'none' }}>2</div>
          </div>
        </div>
      </div>

      {/* Width & Opacity steppers */}
      <div style={{ display: 'flex', padding: '12px 0', borderBottom: `1px solid ${t.border}` }}>
        <div style={{ flex: 1 }}>
          <div style={labelStyle}>Width</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ width: 32, height: 32, borderRadius: 8, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.textSecondary }}>–</span>
            <span style={{ fontSize: 18, fontWeight: 600, minWidth: 68, textAlign: 'center', color: t.textPrimary }}>{widthPct}%</span>
            <span style={{ width: 32, height: 32, borderRadius: 8, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.textSecondary }}>+</span>
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={labelStyle}>Opacity</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ width: 32, height: 32, borderRadius: 8, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.textSecondary }}>–</span>
            <span style={{ fontSize: 18, fontWeight: 600, minWidth: 68, textAlign: 'center', color: t.textPrimary }}>{opacityPct}%</span>
            <span style={{ width: 32, height: 32, borderRadius: 8, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.textSecondary }}>+</span>
          </div>
        </div>
      </div>

      {/* Global Shortcut */}
      <div style={{ paddingTop: 12 }}>
        <div style={labelStyle}>Shortcut: Next Item</div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              flex: 1,
              padding: '7px 12px',
              borderRadius: 6,
              border: `1px solid ${t.border}`,
              background: t.bgHover,
              fontFamily: fonts.mono,
              fontSize: 14,
              color: t.textPrimary,
            }}
          >
            Ctrl+Alt+Shift+N
          </div>
          <div
            style={{
              marginLeft: 10,
              padding: '7px 14px',
              borderRadius: 6,
              border: `1px solid ${t.border}`,
              fontSize: 14,
              color: t.textSecondary,
            }}
          >
            Record
          </div>
        </div>
      </div>
    </div>
  );
};
