'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  IDENTITY,
  HERO_TERMINAL_STEPS,
  HERO_STAMP_WORDS,
  type SkillKeyItem,
} from '@/lib/portfolio-data';
import { formatDhakaTime } from '@/lib/portfolio-utils';

interface HeroSectionProps {
  bootComplete: boolean;
  activeBoardKey: SkillKeyItem | null;
  onSelectKey: (key: SkillKeyItem) => void;
}

const PROGRESS_STAGES = ['RECON', 'OWASP', 'CRYPTO', 'CLOUD', 'HARDEN'] as const;

export function HeroSection({
  bootComplete,
  activeBoardKey,
  onSelectKey,
}: HeroSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [visibleCount, setVisibleCount] = useState<number>(1);
  const [runSeed, setRunSeed] = useState<number>(0);
  const [clockLabel, setClockLabel] = useState<string>('DAC --:--:--');

  useEffect(() => {
    const updateClock = () => setClockLabel(formatDhakaTime(new Date()));
    const initTimer = window.setTimeout(updateClock, 0);
    const id = window.setInterval(updateClock, 1000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(id);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !bootComplete) {
      return;
    }

    const timers: number[] = [];
    const resetTimer = window.setTimeout(() => {
      setVisibleCount(1);
    }, 0);
    timers.push(resetTimer);

    HERO_TERMINAL_STEPS.forEach((_, idx) => {
      if (idx === 0) return;
      const t = window.setTimeout(() => {
        setVisibleCount(idx + 1);
      }, idx * 520);
      timers.push(t);
    });

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [runSeed, prefersReducedMotion, bootComplete]);

  const handleReplay = useCallback(() => {
    setRunSeed((n) => n + 1);
  }, []);

  const effectiveVisibleCount = prefersReducedMotion
    ? HERO_TERMINAL_STEPS.length
    : visibleCount;
  const completedStages = Math.max(0, effectiveVisibleCount - 1);
  const isComplete = effectiveVisibleCount >= HERO_TERMINAL_STEPS.length;

  return (
    <section
      id="top"
      className="sx-grid-light relative border-b-2 pt-10 pb-14 md:pt-14 md:pb-20"
      style={{ borderColor: 'var(--ink)' }}
    >
      <div className="sx-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Column: Pixel Display Identity & Primary CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="lg:col-span-6 flex flex-col items-start pt-2 lg:pt-4"
          >
            <h1 className="sx-hero-name select-none">
              <span className="block">{IDENTITY.firstNameLine}</span>
              <span className="block sx-hero-name-accent">
                {IDENTITY.lastNameLine}
              </span>
            </h1>

            <p
              className="mt-7 inline-block px-3.5 py-2 font-mono-tech text-xs sm:text-sm font-bold tracking-[0.09em] uppercase"
              style={{
                backgroundColor: 'var(--ink)',
                color: 'var(--fg-dark)',
                boxShadow: '4px 4px 0 var(--signal)',
              }}
            >
              {IDENTITY.roleBadge}
            </p>

            <p
              className="mt-6 max-w-[46ch] text-base sm:text-[18px] leading-[1.58] font-medium"
              style={{ color: 'var(--body)' }}
            >
              {IDENTITY.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2.5 min-h-[48px] px-6 py-3 border-2 font-mono-tech text-xs sm:text-[13px] font-bold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 sx-btn-press"
                style={{
                  backgroundColor: 'var(--ink)',
                  borderColor: 'var(--ink)',
                  color: 'var(--signal-hi)',
                  boxShadow: '4px 4px 0 var(--signal)',
                }}
              >
                <span>See my work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 border-2 font-mono-tech text-xs sm:text-[13px] font-bold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 sx-btn-press"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--ink)',
                  color: 'var(--ink)',
                  boxShadow: '4px 4px 0 var(--ink)',
                }}
              >
                <span>Let&apos;s talk</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Live Simulated Lab Terminal + Stamp */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            {/* Brutalist Terminal Window */}
            <div
              className="border-2 overflow-hidden"
              style={{
                backgroundColor: 'var(--ink)',
                borderColor: 'var(--ink)',
                boxShadow: '10px 10px 0 var(--ink)',
              }}
            >
              {/* Terminal Top Bar */}
              <div
                className="flex items-center justify-between gap-3 px-4 py-2.5 border-b-2"
                style={{
                  backgroundColor: '#e7e7e1',
                  borderColor: 'var(--ink)',
                  color: 'var(--ink)',
                }}
              >
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span
                    className="h-3 w-3 border-2"
                    style={{
                      backgroundColor: 'var(--signal)',
                      borderColor: 'var(--ink)',
                    }}
                  />
                  <span
                    className="h-3 w-3 border-2"
                    style={{
                      backgroundColor: 'var(--ink)',
                      borderColor: 'var(--ink)',
                    }}
                  />
                  <span
                    className="h-3 w-3 border-2"
                    style={{
                      backgroundColor: 'transparent',
                      borderColor: 'var(--ink)',
                    }}
                  />
                </div>

                <span className="font-mono-tech text-[11px] sm:text-xs font-semibold truncate">
                  audit.log · thm-lab · demo
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleReplay}
                    aria-label="Replay simulated lab log"
                    className="inline-flex items-center gap-1 px-2 py-1 border font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] cursor-pointer transition-colors hover:bg-[var(--ink)] hover:text-[var(--fg-dark)]"
                    style={{
                      borderColor: 'var(--ink)',
                      color: 'var(--ink)',
                    }}
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span className="hidden sm:inline">Replay</span>
                  </button>
                  <span
                    className="px-2 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em]"
                    style={{
                      backgroundColor: 'var(--ink)',
                      color: 'var(--signal-hi)',
                    }}
                  >
                    SIM LAB
                  </span>
                </div>
              </div>

              {/* Terminal Body */}
              <div
                className="px-5 py-6 sm:px-7 sm:py-7 font-mono-tech text-xs sm:text-[13.5px]"
                style={{ color: 'var(--fg-dark)' }}
              >
                <ul
                  aria-label="Simulated cybersecurity lab walkthrough steps"
                  className="space-y-3"
                >
                  {HERO_TERMINAL_STEPS.map((step, idx) => {
                    const isShown = idx < effectiveVisibleCount;
                    const isLatest = idx === effectiveVisibleCount - 1;
                    const glyphColor =
                      step.glyph === '$'
                        ? 'var(--signal)'
                        : step.glyph === '✓' || step.glyph === '●'
                          ? 'var(--status)'
                          : 'var(--muted-dark)';

                    return (
                      <li
                        key={step.id}
                        className="grid grid-cols-[16px_68px_minmax(0,1fr)_auto] items-baseline gap-x-3 transition-opacity duration-200"
                        style={{ opacity: isShown ? 1 : 0.14 }}
                      >
                        <span
                          aria-hidden="true"
                          className="font-bold"
                          style={{ color: glyphColor }}
                        >
                          {step.glyph}
                        </span>
                        <span
                          className="font-semibold"
                          style={{
                            color:
                              idx === 0
                                ? 'var(--fg-dark)'
                                : 'var(--fg-dark)',
                          }}
                        >
                          {step.stage}
                        </span>
                        <span
                          className="truncate"
                          style={{
                            color:
                              idx === 0
                                ? 'var(--fg-dark)'
                                : 'var(--body-dark)',
                          }}
                        >
                          {step.detail}
                          {isLatest && (
                            <span
                              aria-hidden="true"
                              className="inline-block w-2 h-3.5 ml-1.5 align-middle sx-cursor-blink"
                              style={{ backgroundColor: 'var(--signal)' }}
                            />
                          )}
                        </span>
                        <time
                          className="text-[11px] text-right"
                          style={{ color: 'var(--muted-dark)' }}
                        >
                          {step.duration}
                        </time>
                      </li>
                    );
                  })}
                </ul>

                {/* Segmented Progress Bars */}
                <div
                  aria-hidden="true"
                  className="mt-7 grid grid-cols-5 gap-2"
                >
                  {PROGRESS_STAGES.map((stage, idx) => {
                    const filled = idx < completedStages;
                    return (
                      <div key={stage} className="flex flex-col gap-1.5">
                        <div className="h-2.5 w-full bg-[#2a2a27] overflow-hidden">
                          <div
                            className="h-full transition-transform duration-300 origin-left"
                            style={{
                              backgroundColor: 'var(--status)',
                              transform: filled ? 'scaleX(1)' : 'scaleX(0)',
                            }}
                          />
                        </div>
                        <span
                          className="text-[10px] tracking-[0.06em]"
                          style={{ color: 'var(--muted-dark)' }}
                        >
                          {stage}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Terminal Footer Summary */}
                <div
                  className="mt-5 pt-4 border-t border-dashed flex items-center justify-between gap-4 text-[11px] sm:text-xs"
                  style={{ borderColor: 'var(--border-dark)' }}
                >
                  <span
                    className="font-semibold"
                    style={{ color: 'var(--signal-hi)' }}
                  >
                    {isComplete
                      ? 'simulated run · 5/5 checks passed'
                      : `running stage ${Math.min(completedStages + 1, 5)}/5...`}
                  </span>
                  <span style={{ color: 'var(--fg-dark)' }}>{clockLabel}</span>
                </div>
              </div>
            </div>

            {/* Bottom Row: Three.js 3D Keyboard Landing Slot + Signal Stamp */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-5 pt-2">
              <div className="flex-1 min-w-0 w-full flex flex-col items-center sm:items-start">
                <div
                  id="kbd-slot-hero"
                  data-testid="kbd-slot-hero"
                  aria-label="Interactive 3D 75% mechanical skills keyboard"
                  className="w-full h-[235px] sm:h-[278px] relative"
                />
                {activeBoardKey && (
                  <button
                    type="button"
                    onClick={() => onSelectKey(activeBoardKey)}
                    className="mt-1 inline-flex items-center gap-2 px-2.5 py-1 border font-mono-tech text-[11px] uppercase tracking-[0.06em] cursor-pointer relative z-[45] transition-colors hover:bg-[var(--ink)] hover:text-[var(--fg-dark)]"
                    data-ui-overlay="true"
                    style={{
                      borderColor: 'var(--ink)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink)',
                      boxShadow: '2px 2px 0 var(--signal)',
                    }}
                  >
                    <span className="font-bold" style={{ color: 'var(--signal)' }}>
                      [{activeBoardKey.keyLabel}]
                    </span>
                    <span>{activeBoardKey.name}</span>
                  </button>
                )}
              </div>

              <div
                aria-hidden="true"
                className="shrink-0 self-end border-2 px-5 py-4 font-pixel text-[26px] leading-[0.95] tracking-[0.04em] uppercase select-none"
                style={{
                  backgroundColor: 'var(--signal)',
                  borderColor: 'var(--ink)',
                  color: 'var(--on-signal)',
                  boxShadow: '5px 5px 0 var(--ink)',
                }}
              >
                {HERO_STAMP_WORDS.map((word) => (
                  <span key={word} className="block">
                    {word}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
