'use client';

import React from 'react';
import { motion } from 'motion/react';
import { PRINCIPLE_BANNER } from '@/lib/portfolio-data';
import { SectionBadge } from './SectionBadge';

export function PrincipleBanner() {
  return (
    <section
      aria-label="Engineering principle"
      className="sx-grid-dark border-b-2 py-20 md:py-28"
      style={{ borderColor: 'var(--border-dark)' }}
    >
      <div className="sx-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <SectionBadge
            index={PRINCIPLE_BANNER.index}
            label={PRINCIPLE_BANNER.label}
            dark
          />
          <h2 className="font-pixel text-[clamp(44px,6.8vw,108px)] leading-[0.92] tracking-[0.01em] text-balance max-w-[18ch]">
            {PRINCIPLE_BANNER.lead}{' '}
            <span style={{ color: 'var(--signal)' }}>
              {PRINCIPLE_BANNER.accent}
            </span>
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
