import React from 'react';
import { fonts } from '../kit';
import { NUDGE_DARK, NUDGE_LIGHT } from '../brand';

export interface NudgeInfoViewProps {
  theme?: 'dark' | 'light';
  copied?: boolean;
  openProgress?: number;
}

export const NudgeInfoView: React.FC<NudgeInfoViewProps> = ({
  theme = 'dark',
  copied = false,
  openProgress = 1,
}) => {
  const t = theme === 'dark' ? NUDGE_DARK : NUDGE_LIGHT;
  const p = Math.max(0, Math.min(1, openProgress));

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
        padding: '16px 20px 20px',
        boxSizing: 'border-box',
        maxHeight: 380 * p,
        opacity: Math.min(1, p * 1.4),
        overflow: 'hidden',
      }}
    >
      {/* .info-header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: 10,
          marginBottom: 10,
          borderBottom: `1px solid ${t.border}`,
        }}
      >
        <div>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: t.textMuted, letterSpacing: '0.5px' }}>
            Format
          </span>
          <span style={{ fontSize: 16, fontWeight: 600, color: t.textPrimary, marginLeft: 10 }}>
            Nudge Engine (Unified)
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              padding: '6px 14px',
              borderRadius: 8,
              border: `1px solid ${copied ? t.accent : t.borderSubtle}`,
              background: copied ? t.completeBg : 'transparent',
              color: copied ? t.accent : t.textPrimary,
            }}
          >
            {copied ? 'Copied!' : 'Copy Prompt'}
          </div>
          <div
            style={{
              fontSize: 14,
              marginLeft: 8,
              padding: '6px 14px',
              borderRadius: 8,
              border: `1px solid ${t.border}`,
              color: t.textSecondary,
            }}
          >
            User Guide
          </div>
        </div>
      </div>

      {/* Prompt preview */}
      <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: t.textMuted, letterSpacing: '0.5px', marginBottom: 6 }}>
        Prompt — Paste messy notes into any LLM
      </div>
      <div
        style={{
          background: t.inputBg,
          border: `1px solid ${t.border}`,
          borderRadius: 8,
          padding: '12px 14px',
          fontFamily: fonts.mono,
          fontSize: 14,
          lineHeight: 1.55,
          color: t.textSecondary,
        }}
      >
        <div>You are a plain-text formatter for an ambient HUD teleprompter.</div>
        <div style={{ color: t.textPrimary, marginTop: 4 }}>
          1. Scan input &rarr; <span style={{ color: t.accent }}>#</span> headings &amp; <span style={{ color: t.accent }}>##</span> subsections
        </div>
        <div style={{ color: t.textPrimary }}>
          2. Actionable tasks &rarr; <span style={{ color: t.accent }}>[ ] description</span>
        </div>
        <div style={{ color: t.textPrimary }}>
          3. Passive notes &rarr; <span style={{ color: '#60A5FA' }}>* bullet</span> · plain text
        </div>
      </div>
    </div>
  );
};
