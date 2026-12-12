'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { IDENTITY } from '@/lib/portfolio-data';

interface PortfolioLoaderProps {
  sceneReady: boolean;
  onComplete: () => void;
}

const TOTAL_SEGMENTS = 24;

function getBootStageLabel(percent: number): string {
  if (percent < 28) return 'LOADING DESIGN TOKENS';
  if (percent < 62) return 'BUILDING 75% 3D KEYBOARD MESH';
  if (percent < 94) return 'MAPPING 84 MECHANICAL KEYS';
  return 'SYSTEM READY · ENTERING PORTFOLIO';
}

export function PortfolioLoader({
  sceneReady,
  onComplete,
}: PortfolioLoaderProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [percent, setPercent] = useState<number>(0);
  const [visible, setVisible] = useState<boolean>(true);
  const [completed, setCompleted] = useState<boolean>(false);

  // Instant skip support for ?autostart=1 (testability) or prefers-reduced-motion
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1' || prefersReducedMotion) {
      const id = window.setTimeout(() => {
        setPercent(100);
        setVisible(false);
        setCompleted(true);
        onComplete();
      }, 0);
      return () => window.clearTimeout(id);
    }

    const startTime = performance.now();
    const minDurationMs = 1150;
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / minDurationMs);
      // Crisp ease-out cubic curve pausing at 96% until Three.js scene signals ready
      const eased = 1 - Math.pow(1 - t, 3);
      const cap = sceneReady ? 100 : 96;
      const nextVal = Math.min(cap, Math.round(eased * 100));
      setPercent(nextVal);

      if (t < 1 || !sceneReady) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setPercent(100);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [sceneReady, prefersReducedMotion, onComplete]);

  useEffect(() => {
    if (percent >= 100 && !completed) {
      const holdTimer = window.setTimeout(() => {
        setVisible(false);
        setCompleted(true);
        onComplete();
      }, 240);
      return () => window.clearTimeout(holdTimer);
    }
  }, [percent, completed, onComplete]);

  const filledSegments = Math.round((percent / 100) * TOTAL_SEGMENTS);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="portfolio-boot-loader"
          data-testid="portfolio-loader"
          role="status"
          aria-live="polite"
          aria-label={`Loading portfolio ${percent}%`}
          initial={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] sx-grid-light flex flex-col items-center justify-center px-6 border-b-2"
          style={{ borderColor: 'var(--ink)' }}
        >
          <div className="w-full max-w-[440px] flex flex-col items-start">
            {/* Prompt Line Matching ops.siamparvez.com */}
            <p className="font-mono-tech text-xs sm:text-[13px] tracking-[0.04em] flex items-center gap-1.5">
              <span className="font-bold" style={{ color: 'var(--signal)' }}>
                &gt;_
              </span>
              <span className="font-bold" style={{ color: 'var(--ink)' }}>
                {IDENTITY.fullName}
              </span>
              <span style={{ color: 'var(--muted)' }}>/ portfolio v3.0</span>
            </p>

            {/* Giant Pixel Percentage Readout */}
            <div className="mt-3 flex items-baseline gap-1.5 select-none">
              <span
                className="font-pixel text-[clamp(82px,13vw,138px)] leading-[0.82] tracking-[0.01em] tabular-nums"
                style={{
                  color: 'var(--ink)',
                  textShadow: '5px 5px 0 var(--signal)',
                }}
              >
                {percent}
              </span>
              <span
                className="font-pixel text-[clamp(34px,5vw,52px)] leading-none"
                style={{ color: 'var(--signal)' }}
              >
                %
              </span>
            </div>

            {/* 24-Segment Brutalist Progress Bar */}
            <div
              className="mt-5 w-full border-2 p-1.5 grid gap-1"
              style={{
                gridTemplateColumns: `repeat(${TOTAL_SEGMENTS}, minmax(0, 1fr))`,
                borderColor: 'var(--ink)',
                backgroundColor: 'var(--surface)',
                boxShadow: '4px 4px 0 var(--ink)',
              }}
            >
              {Array.from({ length: TOTAL_SEGMENTS }).map((_, idx) => {
                const active = idx < filledSegments;
                return (
                  <span
                    key={idx}
                    aria-hidden="true"
                    className="h-3.5 sm:h-4 transition-colors duration-75"
                    style={{
                      backgroundColor: active
                        ? 'var(--signal)'
                        : 'rgba(17, 17, 16, 0.08)',
                    }}
                  />
                );
              })}
            </div>

            {/* Status Line + Skip Trigger */}
            <div className="mt-4 w-full flex items-center justify-between gap-4 font-mono-tech text-[11px] uppercase tracking-[0.08em]">
              <span style={{ color: 'var(--muted)' }}>
                {getBootStageLabel(percent)}
              </span>
              <span style={{ color: 'var(--ink)' }}>
                {String(filledSegments).padStart(2, '0')}/{TOTAL_SEGMENTS}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
