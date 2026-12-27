// Brand & theme tokens extracted directly from:
// - e:\AgenticAI\todoPrompter\todo-banner\src\styles.css
// - E:\AgenticAI\nudge-website\index.html
export const BRAND = {
  websiteGround: '#09090b',
  lightStageGround: '#E6EAEF',
  surfaceDark: '#111116',
  borderDark: 'rgba(255, 255, 255, 0.10)',
  emerald: '#10B981',
  emeraldHover: '#059669',
  emeraldGlow: 'rgba(16, 185, 129, 0.22)',
  emeraldTint: 'rgba(16, 185, 129, 0.12)',
  inkLight: '#FFFFFF',
  inkDark: '#111827',
  mutedDark: '#A1A1AA',
} as const;

export interface NudgeThemeTokens {
  bgBanner: string;
  bgExpanded: string;
  bgHover: string;
  bgActive: string;
  textMain: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  headingColor: string;
  accent: string;
  accentHover: string;
  complete: string;
  completeBg: string;
  borderSubtle: string;
  border: string;
  progressBg: string;
  progressFill: string;
  shadow: string;
  inputBg: string;
}

export const NUDGE_DARK: NudgeThemeTokens = {
  bgBanner: 'rgba(18, 18, 28, 0.96)',
  bgExpanded: 'rgba(14, 14, 24, 0.99)',
  bgHover: 'rgba(255, 255, 255, 0.07)',
  bgActive: 'rgba(255, 255, 255, 0.12)',
  textMain: '#ffffff',
  textPrimary: '#e4e4ec',
  textSecondary: '#9898ae',
  textMuted: '#68687e',
  headingColor: '#e4e4ec',
  accent: '#10B981',
  accentHover: '#059669',
  complete: '#10B981',
  completeBg: 'rgba(16, 185, 129, 0.12)',
  borderSubtle: 'rgba(255, 255, 255, 0.12)',
  border: 'rgba(255, 255, 255, 0.07)',
  progressBg: 'rgba(255, 255, 255, 0.10)',
  progressFill: '#10B981',
  shadow: '0 8px 32px rgba(0, 0, 0, 0.55)',
  inputBg: 'rgba(255, 255, 255, 0.05)',
};

export const NUDGE_LIGHT: NudgeThemeTokens = {
  bgBanner: 'rgba(248, 248, 252, 0.97)',
  bgExpanded: 'rgba(252, 252, 255, 0.99)',
  bgHover: 'rgba(0, 0, 0, 0.04)',
  bgActive: 'rgba(0, 0, 0, 0.08)',
  textMain: '#0d0d0d',
  textPrimary: '#1a1a2e',
  textSecondary: '#555570',
  textMuted: '#9090a8',
  headingColor: '#0d0d0d',
  accent: '#10B981',
  accentHover: '#059669',
  complete: '#10B981',
  completeBg: 'rgba(16, 185, 129, 0.10)',
  borderSubtle: 'rgba(0, 0, 0, 0.10)',
  border: 'rgba(0, 0, 0, 0.06)',
  progressBg: 'rgba(0, 0, 0, 0.10)',
  progressFill: '#10B981',
  shadow: '0 8px 32px rgba(0, 0, 0, 0.14)',
  inputBg: 'rgba(0, 0, 0, 0.04)',
};
