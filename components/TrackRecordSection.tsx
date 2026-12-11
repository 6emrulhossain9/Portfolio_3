'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { TRACK_RECORD_METRICS, type MetricItem } from '@/lib/portfolio-data';
import { SectionBadge } from './SectionBadge';

function AnimatedMetricValue({ metric }: { metric: MetricItem }) {
  const [displayValue, setDisplayValue] = useState<number>(metric.numericTarget);
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setHasAnimated(true);
        const start = performance.now();
        const duration = 700;
        const target = metric.numericTarget;

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.max(1, Math.round(eased * target)));
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setDisplayValue(target);
          }
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated, metric.numericTarget]);

  return (
    <span ref={ref} className="font-pixel text-[54px] sm:text-[62px] leading-[0.9] tabular-nums">
      {metric.prefix && (
        <span className="text-[36px] sm:text-[42px] mr-0.5">{metric.prefix}</span>
      )}
      {displayValue}
      {metric.suffix && (
        <span className="text-[28px] sm:text-[32px] ml-1">{metric.suffix}</span>
      )}
    </span>
  );
}

export function TrackRecordSection() {
  return (
    <section
      id="track-record"
      className="sx-grid-light border-b-2 py-20 md:py-28"
      style={{ borderColor: 'var(--ink)' }}
    >
      <div className="sx-container">
        <SectionBadge index="[01]" label="Track record" />

        <h2 className="sx-sec-heading max-w-[20ch]">
          Verified milestones so far
        </h2>

        <p
          className="mt-4 max-w-[54ch] text-base sm:text-[17px] leading-[1.6]"
          style={{ color: 'var(--body)' }}
        >
          Every number below is confirmed from my public repositories, hands-on
          lab profiles, earned certificates, and production work history.
        </p>

        <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRACK_RECORD_METRICS.map((metric, idx) => (
            <motion.li
              key={metric.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.06,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              className="relative grid content-start gap-4 border-2 p-6 pb-7 sx-lift"
              style={{
                backgroundColor: metric.isHot ? 'var(--signal)' : 'var(--surface)',
                borderColor: 'var(--ink)',
                color: metric.isHot ? 'var(--on-signal)' : 'var(--ink)',
                boxShadow: '5px 5px 0 var(--ink)',
              }}
            >
              {metric.isHot && (
                <span
                  aria-hidden="true"
                  className="absolute top-5 right-5 h-3 w-3"
                  style={{ backgroundColor: 'var(--ink)' }}
                />
              )}

              <AnimatedMetricValue metric={metric} />

              <p
                className="text-sm leading-[1.55] font-medium"
                style={{
                  color: metric.isHot ? 'var(--on-signal)' : 'var(--body)',
                }}
              >
                {metric.caption}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
