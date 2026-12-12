'use client';

import React, { useRef, useState } from 'react';
import { Shield, Terminal, Cloud, Code2 } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { FOCUS_AREAS, type FocusAreaItem } from '@/lib/portfolio-data';
import { SectionBadge } from './SectionBadge';

function AreaIcon({ name }: { name: FocusAreaItem['iconName'] }) {
  switch (name) {
    case 'shield':
      return <Shield className="h-7 w-7" aria-hidden="true" />;
    case 'terminal':
      return <Terminal className="h-7 w-7" aria-hidden="true" />;
    case 'cloud':
      return <Cloud className="h-7 w-7" aria-hidden="true" />;
    case 'code':
      return <Code2 className="h-7 w-7" aria-hidden="true" />;
  }
}

interface StickyFocusCardProps {
  area: FocusAreaItem;
  idx: number;
  total: number;
  prefersReducedMotion: boolean;
  onHover: (idx: number) => void;
}

function StickyFocusCard({
  area,
  idx,
  total,
  prefersReducedMotion,
  onHover,
}: StickyFocusCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 85%', 'end 15%'],
  });

  // Subtle physical layer-stack recession as subsequent sticky cards glide over this layer
  const isLast = idx === total - 1;
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.985, 1, isLast ? 1 : 0.965]
  );

  return (
    <motion.div
      ref={cardRef}
      id={`focus-area-${idx}`}
      onMouseEnter={() => onHover(idx)}
      style={
        {
          '--area-idx': idx,
          scale,
          zIndex: idx + 1,
        } as unknown as React.CSSProperties
      }
      className="sx-sticky-area will-change-transform"
    >
      <article
        style={{
          backgroundColor: area.isDark ? 'var(--ink)' : 'var(--surface)',
          color: area.isDark ? 'var(--fg-dark)' : 'var(--ink)',
          borderColor: 'var(--ink)',
          boxShadow: area.isDark
            ? '8px 8px 0 var(--signal)'
            : '8px 8px 0 var(--ink)',
        }}
        className="border-2 p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
      >
        {/* Left Summary Column */}
        <div className="lg:col-span-4 flex flex-col items-start gap-5">
          <span
            className="inline-block px-2.5 py-1.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em]"
            style={{
              backgroundColor: area.isDark ? 'var(--status)' : 'var(--ink)',
              color: area.isDark ? 'var(--ink)' : 'var(--signal-hi)',
            }}
          >
            {area.areaIndex}
          </span>

          <div
            className="grid h-16 w-16 place-items-center border-2"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--ink)',
              color: area.isDark ? 'var(--ink)' : 'var(--signal)',
            }}
          >
            <AreaIcon name={area.iconName} />
          </div>

          <h3 className="font-pixel text-[40px] sm:text-[48px] leading-[0.94] tracking-[0.01em]">
            {area.title}
          </h3>

          <p
            className="text-[15.5px] leading-[1.6]"
            style={{
              color: area.isDark ? 'var(--body-dark)' : 'var(--body)',
            }}
          >
            {area.description}
          </p>

          <span
            className="font-mono-tech text-xs uppercase tracking-[0.08em]"
            style={{
              color: area.isDark ? 'var(--muted-dark)' : 'var(--muted)',
            }}
          >
            {area.countLabel}
          </span>
        </div>

        {/* Right 2x2 Sub-Focus Matrix */}
        <ul
          className="lg:col-span-8 border-t-2 grid grid-cols-1 sm:grid-cols-2"
          style={{
            borderColor: area.isDark ? 'var(--fg-dark)' : 'var(--ink)',
          }}
        >
          {area.items.map((sub, subIdx) => (
            <li
              key={sub.title}
              className={`p-5 sm:p-6 flex flex-col justify-between gap-3 ${
                subIdx % 2 === 1 ? 'sm:border-l' : ''
              } ${subIdx < 2 ? 'border-b' : ''}`}
              style={{
                borderColor: area.isDark
                  ? 'var(--border-dark)'
                  : 'rgba(17, 17, 16, 0.14)',
              }}
            >
              <div>
                <h4 className="font-pixel text-[26px] leading-[1.05] tracking-[0.01em]">
                  {sub.title}
                </h4>
                <p
                  className="mt-2 text-sm sm:text-[15px] leading-[1.58]"
                  style={{
                    color: area.isDark ? 'var(--body-dark)' : 'var(--body)',
                  }}
                >
                  {sub.description}
                </p>
              </div>
              <code
                className="font-mono-tech text-xs pt-2"
                style={{
                  color: area.isDark ? 'var(--muted-dark)' : 'var(--muted)',
                }}
              >
                {sub.stack}
              </code>
            </li>
          ))}
        </ul>
      </article>
    </motion.div>
  );
}

export function FocusAreasSection() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const scrollToArea = (index: number) => {
    setSelectedIdx(index);
    const el = document.getElementById(`focus-area-${index}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="focus"
      className="sx-grid-light border-b-2 py-20 md:py-28"
      style={{ borderColor: 'var(--ink)' }}
    >
      <div className="sx-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <SectionBadge index="[03]" label="Areas of focus" />
            <h2 className="sx-sec-heading max-w-[20ch]">
              What I focus on building &amp; securing
            </h2>
          </div>

          {/* Interactive quick-jump selector tabs */}
          <div
            role="tablist"
            aria-label="Jump to focus area"
            className="flex flex-wrap gap-2"
          >
            {FOCUS_AREAS.map((area, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={area.areaIndex}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => scrollToArea(idx)}
                  className="min-h-[40px] px-3.5 py-2 border-2 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                  style={{
                    borderColor: 'var(--ink)',
                    backgroundColor: isSelected ? 'var(--ink)' : 'var(--surface)',
                    color: isSelected ? 'var(--signal-hi)' : 'var(--ink)',
                    boxShadow: isSelected ? '3px 3px 0 var(--signal)' : 'none',
                  }}
                >
                  0{idx + 1} · {area.title.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Stacked Alternating Light & Dark Layer Cards */}
        <div className="mt-12 flex flex-col gap-9">
          {FOCUS_AREAS.map((area, idx) => (
            <StickyFocusCard
              key={area.areaIndex}
              area={area}
              idx={idx}
              total={FOCUS_AREAS.length}
              prefersReducedMotion={prefersReducedMotion}
              onHover={setSelectedIdx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
