'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { PRINCIPLE_BANNER } from '@/lib/portfolio-data';
import { SectionBadge } from './SectionBadge';

/**
 * Scroll-driven pixel-art kinetic illustration:
 * An obsidian security boot drops from above to stomp a pixel exploit bug
 * as the reader scrolls through Section [00], echoing ops.siamparvez.com's iconic kinetic layer.
 */
function PixelStompKinetic({
  bootY,
  bootRotate,
  bugScaleY,
  bugOpacity,
}: {
  bootY: ReturnType<typeof useTransform<number, number>>;
  bootRotate: ReturnType<typeof useTransform<number, number>>;
  bugScaleY: ReturnType<typeof useTransform<number, number>>;
  bugOpacity: ReturnType<typeof useTransform<number, number>>;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative w-[176px] h-[168px] shrink-0 select-none hidden md:block"
    >
      {/* Pixel Exploit Bug (flattened on stomp) */}
      <motion.div
        style={{ scaleY: bugScaleY, opacity: bugOpacity }}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 origin-bottom"
      >
        <svg
          width="112"
          height="68"
          viewBox="0 0 14 9"
          shapeRendering="crispEdges"
          className="block"
        >
          {/* Antennae */}
          <rect x="4" y="0" width="1" height="1" fill="#111110" />
          <rect x="9" y="0" width="1" height="1" fill="#111110" />
          <rect x="5" y="1" width="1" height="1" fill="#111110" />
          <rect x="8" y="1" width="1" height="1" fill="#111110" />
          {/* Shell */}
          <rect x="3" y="2" width="8" height="5" fill="#ff4a1c" />
          <rect x="4" y="1" width="6" height="1" fill="#111110" />
          <rect x="6" y="2" width="2" height="5" fill="#111110" />
          {/* Eyes & Legs */}
          <rect x="4" y="3" width="1" height="1" fill="#f5f5f0" />
          <rect x="9" y="3" width="1" height="1" fill="#f5f5f0" />
          <rect x="1" y="3" width="2" height="1" fill="#111110" />
          <rect x="11" y="3" width="2" height="1" fill="#111110" />
          <rect x="0" y="5" width="3" height="1" fill="#111110" />
          <rect x="11" y="5" width="3" height="1" fill="#111110" />
          <rect x="2" y="7" width="2" height="1" fill="#111110" />
          <rect x="10" y="7" width="2" height="1" fill="#111110" />
        </svg>
      </motion.div>

      {/* Pixel Security Boot (drops and stomps down on scroll) */}
      <motion.div
        style={{ y: bootY, rotate: bootRotate }}
        className="absolute top-0 left-1/2 -translate-x-1/2 origin-bottom"
      >
        <svg
          width="136"
          height="108"
          viewBox="0 0 16 13"
          shapeRendering="crispEdges"
          className="block"
        >
          {/* Boot shaft outline */}
          <rect x="2" y="0" width="8" height="7" fill="#111110" />
          <rect x="3" y="1" width="6" height="5" fill="#fbfbf8" />
          {/* Laces / stripes */}
          <rect x="6" y="2" width="3" height="1" fill="#ff4a1c" />
          <rect x="6" y="4" width="3" height="1" fill="#ff4a1c" />
          {/* Toe box */}
          <rect x="2" y="6" width="12" height="4" fill="#111110" />
          <rect x="3" y="7" width="10" height="2" fill="#fbfbf8" />
          {/* Signal sole */}
          <rect x="1" y="10" width="14" height="2" fill="#ff4a1c" />
          {/* Tread studs */}
          <rect x="2" y="12" width="2" height="1" fill="#111110" />
          <rect x="6" y="12" width="2" height="1" fill="#111110" />
          <rect x="10" y="12" width="2" height="1" fill="#111110" />
          <rect x="13" y="12" width="1" height="1" fill="#111110" />
        </svg>
      </motion.div>
    </div>
  );
}

export function PrincipleBanner() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Scroll-linked sweep of the signal highlight block behind the key phrase
  const highlightScaleX = useTransform(scrollYProgress, [0.18, 0.48], [0, 1]);
  // Scroll-linked stomp animation for the pixel boot & exploit bug
  const bootY = useTransform(scrollYProgress, [0.14, 0.44, 0.62], [-26, 48, 52]);
  const bootRotate = useTransform(scrollYProgress, [0.14, 0.44, 0.62], [-10, 0, 0]);
  const bugScaleY = useTransform(scrollYProgress, [0.36, 0.48], [1, 0.28]);
  const bugOpacity = useTransform(scrollYProgress, [0.36, 0.56], [1, 0.62]);

  return (
    <section
      ref={sectionRef}
      id="principle-banner"
      aria-label="Security principle"
      className="relative border-b-2 py-20 md:py-28 overflow-x-clip"
      style={{
        backgroundColor: 'var(--bone)',
        borderColor: 'var(--ink)',
      }}
    >
      <div className="sx-container">
        <SectionBadge
          index={PRINCIPLE_BANNER.index}
          label={PRINCIPLE_BANNER.label}
        />

        <div className="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-10">
          <h2 className="font-pixel text-[clamp(44px,7.2vw,112px)] leading-[0.9] tracking-[0.01em] uppercase max-w-[16ch]">
            <span className="block" style={{ color: 'var(--ink)' }}>
              Break it
            </span>
            <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 mt-1">
              <span className="relative inline-block px-3 py-1">
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left"
                  style={{
                    backgroundColor: 'var(--signal)',
                    scaleX: prefersReducedMotion ? 1 : highlightScaleX,
                  }}
                />
                <span
                  className="relative z-10"
                  style={{ color: 'var(--ink)' }}
                >
                  in the lab
                </span>
              </span>

              <span
                className="inline-block px-4 py-1.5 text-[0.42em] leading-none tracking-[0.03em] -rotate-2"
                style={{
                  backgroundColor: 'var(--ink)',
                  color: 'var(--fg-dark)',
                  boxShadow: '4px 4px 0 var(--signal)',
                }}
              >
                before it breaks in prod.
              </span>
            </span>
          </h2>

          {!prefersReducedMotion && (
            <PixelStompKinetic
              bootY={bootY}
              bootRotate={bootRotate}
              bugScaleY={bugScaleY}
              bugOpacity={bugOpacity}
            />
          )}
        </div>
      </div>
    </section>
  );
}
