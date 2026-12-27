import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
}

export const IconPlus: React.FC<IconProps> = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M8 3.2v9.6M3.2 8h9.6" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const IconFile: React.FC<IconProps> = ({ size = 15, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path
      d="M4 2.2h5.2L12.5 5.5v8.3a.8.8 0 0 1-.8.8H4a.8.8 0 0 1-.8-.8V3a.8.8 0 0 1 .8-.8Z"
      fill={color}
      fillOpacity="0.85"
    />
    <path d="M9 2.2V5.8h3.5" fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth="1.1" />
  </svg>
);

export const IconEdit: React.FC<IconProps> = ({ size = 15, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path
      d="M11.6 2.4a1.2 1.2 0 0 1 1.7 1.7l-7.2 7.2-2.6.7.7-2.6 7.4-7Z"
      stroke={color}
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconPlay: React.FC<IconProps> = ({ size = 14, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M4.5 3.2L12.5 8l-8 4.8V3.2Z" fill={color} />
  </svg>
);

export const IconPause: React.FC<IconProps> = ({ size = 14, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <rect x="4" y="3.2" width="2.8" height="9.6" rx="0.6" fill={color} />
    <rect x="9.2" y="3.2" width="2.8" height="9.6" rx="0.6" fill={color} />
  </svg>
);

export const IconPin: React.FC<IconProps> = ({ size = 15, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path
      d="M9.8 2.4l3.8 3.8-1.4 1.4-1.1-.4-2.5 2.5.4 2-1.2 1.2-2.4-2.4-2.8 2.8-.9-.9 2.8-2.8-2.4-2.4 1.2-1.2 2 .4 2.5-2.5-.4-1.1 1.4-1.4Z"
      fill={color}
    />
  </svg>
);

export const IconEye: React.FC<IconProps> = ({ size = 15, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path
      d="M1.8 8s2.4-4 6.2-4 6.2 4 6.2 4-2.4 4-6.2 4S1.8 8 1.8 8Z"
      stroke={color}
      strokeWidth="1.4"
    />
    <circle cx="8" cy="8" r="1.8" fill={color} />
  </svg>
);

export const IconGear: React.FC<IconProps> = ({ size = 15, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="2.2" stroke={color} strokeWidth="1.5" />
    <path
      d="M8 1.8v1.5M8 12.7v1.5M1.8 8h1.5M12.7 8h1.5M3.6 3.6l1.1 1.1M11.3 11.3l1.1 1.1M12.4 3.6l-1.1 1.1M4.7 11.3l-1.1 1.1"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const IconInfo: React.FC<IconProps> = ({ size = 15, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6" stroke={color} strokeWidth="1.4" />
    <path d="M8 7.3v3.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="8" cy="5" r="0.9" fill={color} />
  </svg>
);

export const IconClose: React.FC<IconProps> = ({ size = 14, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M4 4l8 8M12 4l-8 8" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const IconExpand: React.FC<IconProps> = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none">
    <path
      d="M3 6.5V3.8a.8.8 0 0 1 .8-.8h2.7M11.5 3h2.7a.8.8 0 0 1 .8.8v2.7M15 11.5v2.7a.8.8 0 0 1-.8.8h-2.7M6.5 15H3.8a.8.8 0 0 1-.8-.8v-2.7"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const IconArrowUp: React.FC<IconProps> = ({ size = 13, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path d="M7 11V3M3.8 6L7 2.8 10.2 6" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconArrowDown: React.FC<IconProps> = ({ size = 13, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path d="M7 3v8M3.8 8L7 11.2 10.2 8" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({ size = 16, color = '#ffffff' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M3.4 8.3l3.1 3.1 6.1-6.5" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconDockLeft: React.FC<IconProps> = ({ size = 14, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <rect x="2" y="3" width="12" height="10" rx="2" stroke={color} strokeWidth="1.4" strokeOpacity="0.55" />
    <rect x="3.5" y="4.5" width="4.5" height="2" rx="0.8" fill={color} />
  </svg>
);

export const IconDockCenter: React.FC<IconProps> = ({ size = 14, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <rect x="2" y="3" width="12" height="10" rx="2" stroke={color} strokeWidth="1.4" strokeOpacity="0.55" />
    <rect x="5.2" y="4.5" width="5.6" height="2" rx="0.8" fill={color} />
  </svg>
);

export const IconDockRight: React.FC<IconProps> = ({ size = 14, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <rect x="2" y="3" width="12" height="10" rx="2" stroke={color} strokeWidth="1.4" strokeOpacity="0.55" />
    <rect x="8" y="4.5" width="4.5" height="2" rx="0.8" fill={color} />
  </svg>
);
