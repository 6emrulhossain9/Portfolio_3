'use client';

import React, { useEffect, useState } from 'react';
import {
  KEYBOARD_KEYS,
  type KeyColorTone,
  type SkillKeyItem,
} from '@/lib/portfolio-data';
import { findKeyByPhysicalCode } from '@/lib/portfolio-utils';

interface MechanicalKeyboardProps {
  variant: 'hero' | 'skills' | 'footer';
  highlightedKeyId?: string | null;
  onInspectKey?: (key: SkillKeyItem) => void;
  enablePhysicalTyping?: boolean;
}

const TONE_STYLES: Record<
  KeyColorTone,
  { face: string; skirt: string; text: string }
> = {
  signal: { face: '#ff4a1c', skirt: '#b52d0a', text: '#111110' },
  status: { face: '#2ead33', skirt: '#1d7320', text: '#111110' },
  cobalt: { face: '#2563eb', skirt: '#173e99', text: '#f5f5f0' },
  amber: { face: '#eab308', skirt: '#a17704', text: '#111110' },
  violet: { face: '#7c3aed', skirt: '#4f1fa3', text: '#f5f5f0' },
  teal: { face: '#0d9488', skirt: '#095f58', text: '#f5f5f0' },
  crimson: { face: '#dc2626', skirt: '#8f1717', text: '#f5f5f0' },
  charcoal: { face: '#292927', skirt: '#141413', text: '#f5f5f0' },
  paper: { face: '#ecece6', skirt: '#aba99f', text: '#111110' },
};

export function MechanicalKeyboard({
  variant,
  highlightedKeyId = null,
  onInspectKey,
  enablePhysicalTyping = false,
}: MechanicalKeyboardProps) {
  const [activeCode, setActiveCode] = useState<string | null>(null);
  const [hoveredKey, setHoveredKey] = useState<SkillKeyItem | null>(null);
  const [lastTypedKey, setLastTypedKey] = useState<SkillKeyItem | null>(null);

  useEffect(() => {
    if (!enablePhysicalTyping) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      const match = findKeyByPhysicalCode(KEYBOARD_KEYS, event.code);
      if (!match) return;

      setActiveCode(match.keyCode);
      setLastTypedKey(match);
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (activeCode && event.code.toLowerCase() === activeCode.toLowerCase()) {
        setActiveCode(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [enablePhysicalTyping, activeCode]);

  const readoutKey =
    hoveredKey ||
    (highlightedKeyId
      ? KEYBOARD_KEYS.find((k) => k.id === highlightedKeyId) ?? null
      : null) ||
    lastTypedKey;

  const isCompact = variant !== 'skills';

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Live Key Readout Bar (Skills board only) */}
      {variant === 'skills' && (
        <div
          className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2 font-mono-tech text-xs"
          style={{
            borderColor: 'var(--border-dark)',
            backgroundColor: 'rgba(245, 245, 240, 0.04)',
          }}
        >
          <span className="truncate" style={{ color: 'var(--fg-dark)' }}>
            {readoutKey ? (
              <>
                <span style={{ color: 'var(--signal-hi)' }}>
                  [{readoutKey.keyLabel}]
                </span>{' '}
                <strong>{readoutKey.name}</strong> · {readoutKey.category}
              </>
            ) : (
              <span style={{ color: 'var(--muted-dark)' }}>
                Type on your keyboard or click any keycap to inspect a tool
              </span>
            )}
          </span>
          {readoutKey && onInspectKey && (
            <button
              type="button"
              onClick={() => onInspectKey(readoutKey)}
              className="px-2.5 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] cursor-pointer whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--signal)',
                color: 'var(--on-signal)',
              }}
            >
              Inspect key
            </button>
          )}
        </div>
      )}

      {/* Tilted 3D Mechanical Keyboard Chassis */}
      <div
        className={`relative mx-auto w-full transition-transform duration-300 ${
          variant === 'skills'
            ? 'max-w-[680px] py-3'
            : variant === 'footer'
              ? 'max-w-[540px] py-2'
              : 'max-w-[440px] py-1'
        }`}
      >
        <div
          className="rounded-xl p-2.5 sm:p-3.5 border-2 select-none"
          style={{
            backgroundColor: '#171715',
            borderColor: '#2c2c29',
            boxShadow:
              variant === 'hero'
                ? '0 10px 0 var(--signal), 0 14px 24px rgba(17,17,16,0.22)'
                : '0 12px 0 var(--signal), 0 18px 32px rgba(0,0,0,0.45)',
            transform:
              variant === 'skills'
                ? 'perspective(1100px) rotateX(10deg) rotateZ(-3deg)'
                : 'perspective(1100px) rotateX(14deg) rotateZ(-5deg)',
          }}
        >
          <div
            role="group"
            aria-label="Interactive 60-key cybersecurity and engineering skills keyboard"
            className="grid grid-cols-12 gap-1 sm:gap-1.5"
          >
            {KEYBOARD_KEYS.map((item) => {
              const tone = TONE_STYLES[item.tone];
              const isPressed = activeCode === item.keyCode;
              const isHighlighted = highlightedKeyId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setLastTypedKey(item);
                    onInspectKey?.(item);
                  }}
                  onMouseEnter={() => setHoveredKey(item)}
                  onMouseLeave={() => setHoveredKey(null)}
                  onFocus={() => setHoveredKey(item)}
                  aria-label={`${item.name} (${item.category}) — press to inspect`}
                  className={`group relative flex flex-col items-center justify-center overflow-hidden rounded-[5px] border border-black/35 cursor-pointer transition-transform duration-100 ${
                    isCompact
                      ? 'h-7 sm:h-9 px-0.5'
                      : 'h-9 sm:h-11 px-0.5'
                  }`}
                  style={{
                    backgroundColor: tone.face,
                    color: tone.text,
                    boxShadow: isPressed
                      ? `0 1px 0 ${tone.skirt}`
                      : isHighlighted
                        ? `0 3px 0 ${tone.skirt}, 0 0 0 2px var(--fg-dark)`
                        : `0 3px 0 ${tone.skirt}, inset 0 1px 0 rgba(255,255,255,0.28)`,
                    transform: isPressed
                      ? 'translateY(2px)'
                      : isHighlighted
                        ? 'translateY(-2px)'
                        : undefined,
                  }}
                >
                  <span
                    className={`font-mono-tech font-bold leading-none tracking-[-0.04em] ${
                      isCompact
                        ? 'text-[6.5px] sm:text-[7.5px]'
                        : 'text-[7.5px] sm:text-[8.5px]'
                    }`}
                  >
                    {item.shortTag}
                  </span>
                  {!isCompact && (
                    <span className="hidden sm:block font-mono-tech text-[7px] opacity-65 leading-none mt-0.5">
                      {item.keyLabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
