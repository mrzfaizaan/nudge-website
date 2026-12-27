import React from 'react';
import { fonts } from '../kit';
import { NUDGE_DARK, NUDGE_LIGHT } from '../brand';
import { IconCheck } from './NudgeIcons';

export interface ExpandedRowItem {
  id: string;
  kind: 'header' | 'task';
  level?: 1 | 2;
  text: string;
  mode?: 'action' | 'bullet' | 'plain';
  done?: boolean;
  active?: boolean;
  context?: string;
  dragging?: boolean;
  dragOver?: boolean;
  translateY?: number;
}

export interface NudgeExpandedViewProps {
  theme?: 'dark' | 'light';
  items: ExpandedRowItem[];
  inputText?: string;
  openProgress?: number;
}

export const NudgeExpandedView: React.FC<NudgeExpandedViewProps> = ({
  theme = 'dark',
  items,
  inputText = '',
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
        padding: 18,
        boxSizing: 'border-box',
        maxHeight: 520 * p,
        opacity: Math.min(1, p * 1.4),
        overflow: 'hidden',
      }}
    >
      {/* #add-task-row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          paddingBottom: 12,
          marginBottom: 10,
          borderBottom: `1px solid ${t.border}`,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: '8px 12px',
            borderRadius: 6,
            border: `1px solid ${inputText ? t.accent : t.borderSubtle}`,
            background: t.inputBg,
            color: inputText ? t.textPrimary : t.textMuted,
            fontSize: 16,
          }}
        >
          {inputText || 'Add a task...'}
        </div>
        <div
          style={{
            width: 36,
            height: 36,
            marginLeft: 8,
            borderRadius: 6,
            border: `1px solid ${t.borderSubtle}`,
            background: t.inputBg,
            color: t.textSecondary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 20,
          }}
        >
          +
        </div>
        <div
          style={{
            width: 36,
            height: 36,
            marginLeft: 8,
            borderRadius: 6,
            border: `1px solid ${t.borderSubtle}`,
            background: t.inputBg,
            color: t.textSecondary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
          }}
        >
          ⊟
        </div>
      </div>

      {/* #expanded-task-list */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {items.map((item, idx) => {
          if (item.kind === 'header') {
            const isChild = item.level === 2;
            return (
              <div
                key={item.id}
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  color: isChild ? t.textSecondary : t.headingColor,
                  padding: `${isChild ? 4 : 10}px 8px 4px ${isChild ? 22 : 8}px`,
                  marginTop: idx > 0 ? 4 : 0,
                }}
              >
                {item.text}
              </div>
            );
          }

          return (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '9px 12px',
                borderRadius: 8,
                background: item.active ? t.bgActive : item.dragging ? t.bgHover : 'transparent',
                borderTop: item.dragOver ? `2.5px solid ${t.accent}` : '2.5px solid transparent',
                opacity: item.dragging ? 0.72 : 1,
                transform:
                  item.dragging || item.translateY
                    ? `translate(${item.dragging ? 10 : 0}px, ${item.translateY ?? 0}px) scale(${item.dragging ? 1.015 : 1})`
                    : undefined,
                boxShadow: item.dragging ? '0 10px 26px rgba(0,0,0,0.42)' : undefined,
                position: item.dragging ? 'relative' : undefined,
                zIndex: item.dragging ? 10 : undefined,
                marginTop: 3,
              }}
            >
              {item.mode === 'action' && (
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 4,
                    border: `1.8px solid ${item.done ? t.complete : t.textMuted}`,
                    background: item.done ? t.complete : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 12,
                    flexShrink: 0,
                  }}
                >
                  {item.done && <IconCheck size={13} color="#ffffff" />}
                </div>
              )}
              {item.mode === 'bullet' && (
                <div
                  style={{
                    width: 20,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 12,
                    flexShrink: 0,
                    fontSize: 18,
                    color: t.textSecondary,
                  }}
                >
                  •
                </div>
              )}
              <span
                style={{
                  flex: 1,
                  fontSize: 17,
                  fontWeight: 480,
                  color: item.done ? t.textMuted : t.textPrimary,
                  textDecoration: item.done ? 'line-through' : 'none',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {item.text}
              </span>
              {item.context && (
                <span style={{ fontSize: 12, color: t.textMuted, marginLeft: 12, flexShrink: 0 }}>
                  {item.context}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
