'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import {
  VERIFIED_ENDORSEMENT,
  VERIFIED_RECOGNITION_CARDS,
} from '@/lib/portfolio-data';
import { SectionBadge } from './SectionBadge';

export function RecognitionSection() {
  return (
    <section
      id="recognition"
      className="sx-grid-light border-b-2 py-20 md:py-28"
      style={{ borderColor: 'var(--ink)' }}
    >
      <div className="sx-container">
        {/* Header Row: Title Left, Verified Rank Block Right */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <SectionBadge index="[07]" label="Recognition & reference" />
            <h2 className="sx-sec-heading max-w-[18ch]">
              Verified work & labs
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span
              className="font-pixel text-[58px] sm:text-[72px] leading-none"
              style={{
                color: 'var(--ink)',
                textShadow: '4px 4px 0 var(--signal)',
              }}
            >
              TOP 5%
            </span>
            <div className="flex flex-col gap-1">
              <span
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold uppercase tracking-[0.06em]"
                style={{ color: 'var(--signal)' }}
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Verified record</span>
              </span>
              <span
                className="font-mono-tech text-xs max-w-[20ch]"
                style={{ color: 'var(--body)' }}
              >
                TryHackMe ranking & 12 confirmed credentials
              </span>
            </div>
          </div>
        </div>

        {/* Featured Dark Endorsement Card (Genuine Manager Reference from LevelUP Service Ltd.) */}
        <motion.figure
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-10 border-2 p-8 sm:p-12"
          style={{
            backgroundColor: 'var(--ink)',
            borderColor: 'var(--ink)',
            color: 'var(--fg-dark)',
            boxShadow: '10px 10px 0 var(--signal)',
          }}
        >
          <blockquote className="font-pixel text-[34px] sm:text-[50px] lg:text-[58px] leading-[1.02] tracking-[0.01em] max-w-[24ch]">
            “{VERIFIED_ENDORSEMENT.quote}”
          </blockquote>

          <figcaption className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-5 border-t border-dashed" style={{ borderColor: 'var(--border-dark)' }}>
            <p className="font-mono-tech text-xs sm:text-sm">
              <strong style={{ color: 'var(--signal-hi)' }}>
                {VERIFIED_ENDORSEMENT.author}
              </strong>{' '}
              <span style={{ color: 'var(--body-dark)' }}>
                · {VERIFIED_ENDORSEMENT.role}
              </span>
            </p>
            <p
              className="font-mono-tech text-xs"
              style={{ color: 'var(--muted-dark)' }}
            >
              {VERIFIED_ENDORSEMENT.context}
            </p>
          </figcaption>
        </motion.figure>

        {/* 3 Verified Practice & Recognition Cards (Honest Achievements, Zero Fabricated Reviews) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {VERIFIED_RECOGNITION_CARDS.map((card, idx) => (
            <motion.figure
              key={card.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.06,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              className="border-2 p-6 sm:p-7 flex flex-col justify-between gap-5 sx-lift"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--ink)',
                boxShadow: '6px 6px 0 var(--ink)',
              }}
            >
              <div>
                <p
                  className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em]"
                  style={{ color: 'var(--signal)' }}
                >
                  {card.eyebrow}
                </p>
                <h3 className="mt-2 font-pixel text-[28px] leading-[1.05]">
                  {card.title}
                </h3>
                <blockquote
                  className="mt-3 text-[15px] leading-[1.6]"
                  style={{ color: 'var(--body)' }}
                >
                  {card.summary}
                </blockquote>
              </div>

              <figcaption
                className="pt-4 border-t border-dashed flex flex-col gap-0.5"
                style={{ borderColor: 'rgba(17, 17, 16, 0.22)' }}
              >
                <span className="font-semibold text-sm" style={{ color: 'var(--ink)' }}>
                  {card.source}
                </span>
                <span
                  className="font-mono-tech text-xs"
                  style={{ color: 'var(--muted)' }}
                >
                  {card.meta}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
