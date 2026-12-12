'use client';

import React, { useRef } from 'react';
import { Check } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { EXPERIENCE_TIMELINE } from '@/lib/portfolio-data';
import { SectionBadge } from './SectionBadge';

export function ExperienceSection() {
  const listRef = useRef<HTMLOListElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 65%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="sx-grid-dark border-b-2 py-20 md:py-28"
      style={{ borderColor: 'var(--border-dark)' }}
    >
      <div className="sx-container">
        <SectionBadge index="[05]" label="Experience" dark />

        <h2 className="sx-sec-heading max-w-[20ch]">
          Production craft &amp; lab discipline.
        </h2>

        <p
          className="mt-3 font-pixel text-2xl sm:text-3xl tracking-[0.02em]"
          style={{ color: 'var(--signal)' }}
        >
          Honest record of work, volunteering, and hands-on security practice.
        </p>

        {/* Vertical Versioned Timeline with Scroll-Driven Signal Progress Spine */}
        <ol ref={listRef} className="mt-14 relative space-y-6">
          {/* Background Dashed Track (Desktop) */}
          <span
            aria-hidden="true"
            className="hidden md:block absolute left-[17px] top-5 bottom-8 w-0 border-l-2 border-dashed"
            style={{ borderColor: 'var(--border-dark)' }}
          />
          {/* Scroll-Linked Active Signal Progress Rail (Desktop) */}
          <motion.span
            aria-hidden="true"
            className="hidden md:block absolute left-[16px] top-5 bottom-8 w-[4px] origin-top"
            style={{
              backgroundColor: 'var(--signal)',
              scaleY: prefersReducedMotion ? 1 : spineScaleY,
            }}
          />

          {EXPERIENCE_TIMELINE.map((entry, idx) => (
            <motion.li
              key={entry.version}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.36,
                delay: idx * 0.08,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              className="relative grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] gap-4 md:gap-8 items-start"
            >
              {/* Left Node + Version + Date */}
              <div className="relative flex md:items-start gap-4 pt-1 z-10">
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 shrink-0 place-items-center border-2"
                  style={{
                    borderColor: entry.isCurrent
                      ? 'var(--signal)'
                      : 'var(--border-dark)',
                    backgroundColor: 'var(--ink)',
                  }}
                >
                  <span
                    className="h-3.5 w-3.5"
                    style={{
                      backgroundColor: entry.isCurrent
                        ? 'var(--signal)'
                        : 'var(--muted-dark)',
                    }}
                  />
                </span>

                <div className="flex flex-col items-start gap-2">
                  <span
                    className="inline-block px-2.5 py-1 font-mono-tech text-xs font-bold"
                    style={{
                      backgroundColor: entry.isCurrent
                        ? 'var(--signal)'
                        : 'var(--fg-dark)',
                      color: entry.isCurrent ? 'var(--on-signal)' : 'var(--ink)',
                    }}
                  >
                    {entry.version}
                  </span>
                  <span
                    className="font-mono-tech text-xs"
                    style={{
                      color: entry.isCurrent
                        ? 'var(--signal-hi)'
                        : 'var(--muted-dark)',
                    }}
                  >
                    {entry.period}
                  </span>
                </div>
              </div>

              {/* Right Brutalist Role Card */}
              <article
                className="border-2 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start sx-lift"
                style={{
                  backgroundColor: 'var(--ink-soft)',
                  borderColor: entry.isCurrent
                    ? 'var(--signal)'
                    : 'var(--border-dark)',
                  boxShadow: entry.isCurrent
                    ? '7px 7px 0 var(--signal)'
                    : 'none',
                }}
              >
                <div className="lg:col-span-5">
                  <h3 className="font-pixel text-[32px] sm:text-[38px] leading-[0.96] uppercase tracking-[0.02em]">
                    {entry.role}
                  </h3>
                  <p
                    className="mt-2 font-mono-tech text-xs uppercase tracking-[0.07em]"
                    style={{ color: 'var(--muted-dark)' }}
                  >
                    {entry.organization} · {entry.locationOrMeta}
                  </p>
                </div>

                <ul className="lg:col-span-7 space-y-2.5 text-sm sm:text-[15.5px] leading-[1.55]">
                  {entry.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5"
                      style={{ color: 'var(--body-dark)' }}
                    >
                      <Check
                        className="h-4 w-4 mt-1 shrink-0"
                        style={{ color: 'var(--status)' }}
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
