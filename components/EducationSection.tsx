'use client';

import React, { useState } from 'react';
import { GraduationCap, Award, ChevronDown, ChevronUp } from 'lucide-react';
import { EDUCATION_LIST, CERTIFICATIONS } from '@/lib/portfolio-data';
import { getVisibleCertifications } from '@/lib/portfolio-utils';
import { SectionBadge } from './SectionBadge';

export function EducationSection() {
  const [showAllCerts, setShowAllCerts] = useState(false);
  const displayedCerts = getVisibleCertifications(CERTIFICATIONS, showAllCerts, 4);

  return (
    <section
      id="education"
      className="sx-grid-light border-b-2 py-20 md:py-28"
      style={{ borderColor: 'var(--ink)' }}
    >
      <div className="sx-container">
        <SectionBadge index="[06]" label="Education & credentials" />

        <h2 className="sx-sec-heading max-w-[18ch]">Where it started</h2>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column: Academic Education */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span
                className="inline-block px-2.5 py-1.5 font-mono-tech text-xs font-bold uppercase tracking-[0.08em]"
                style={{
                  backgroundColor: 'var(--ink)',
                  color: 'var(--signal-hi)',
                }}
              >
                Education
              </span>
              <span
                className="font-mono-tech text-xs uppercase tracking-[0.08em]"
                style={{ color: 'var(--muted)' }}
              >
                02 degrees
              </span>
            </div>

            <article
              className="border-2 p-7 sm:p-8 sx-lift"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--ink)',
                boxShadow: '10px 10px 0 var(--ink)',
              }}
            >
              <div className="divide-y-2 divide-dashed" style={{ borderColor: 'var(--ink)' }}>
                {EDUCATION_LIST.map((edu, idx) => (
                  <div
                    key={edu.degree}
                    className={`grid grid-cols-[52px_minmax(0,1fr)] gap-5 items-start ${
                      idx > 0 ? 'pt-7 mt-7' : ''
                    }`}
                  >
                    <div
                      className="grid h-13 w-13 place-items-center border-2"
                      style={{
                        backgroundColor: 'var(--bone)',
                        borderColor: 'var(--ink)',
                        color: 'var(--signal)',
                      }}
                    >
                      <GraduationCap className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <div>
                      <span
                        className="inline-block px-2 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em]"
                        style={{
                          backgroundColor: 'var(--signal)',
                          color: 'var(--on-signal)',
                        }}
                      >
                        {edu.period}
                      </span>

                      <h3 className="mt-3 font-pixel text-[30px] sm:text-[34px] leading-[1.02]">
                        {edu.degree}
                      </h3>

                      <p
                        className="mt-1.5 text-[15px] font-semibold"
                        style={{ color: 'var(--body)' }}
                      >
                        {edu.institution}
                      </p>

                      <div
                        className="mt-5 pt-4 border-t-2 border-dashed flex items-baseline gap-3.5"
                        style={{ borderColor: 'rgba(17, 17, 16, 0.25)' }}
                      >
                        <span
                          className="font-mono-tech text-[11px] uppercase tracking-[0.08em]"
                          style={{ color: 'var(--muted)' }}
                        >
                          {edu.noteLabel}
                        </span>
                        <span className="font-pixel text-3xl sm:text-4xl leading-none">
                          {edu.noteValue}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>

          {/* Right Column: Verified Certifications (Expandable to all 12) */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span
                className="inline-block px-2.5 py-1.5 font-mono-tech text-xs font-bold uppercase tracking-[0.08em]"
                style={{
                  backgroundColor: 'var(--ink)',
                  color: 'var(--signal-hi)',
                }}
              >
                Certifications
              </span>
              <span
                className="font-mono-tech text-xs uppercase tracking-[0.08em]"
                style={{ color: 'var(--muted)' }}
              >
                {String(CERTIFICATIONS.length).padStart(2, '0')} unlocked
              </span>
            </div>

            <article
              className="border-2 p-7 sm:p-8 sx-lift"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--ink)',
                boxShadow: '10px 10px 0 var(--ink)',
              }}
            >
              <ul className="space-y-6">
                {displayedCerts.map((cert, idx) => (
                  <li
                    key={`${cert.number}-${cert.title}`}
                    className={`grid grid-cols-[44px_minmax(0,1fr)] gap-4 items-start ${
                      idx > 0 ? 'pt-6 border-t-2 border-dashed' : ''
                    }`}
                    style={{
                      borderColor: 'rgba(17, 17, 16, 0.22)',
                    }}
                  >
                    <div
                      className="grid h-11 w-11 place-items-center border-2"
                      style={{
                        backgroundColor: 'var(--bone)',
                        borderColor: 'var(--ink)',
                        color: 'var(--signal)',
                      }}
                    >
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="inline-block px-2 py-0.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.05em]"
                          style={{
                            backgroundColor: 'var(--signal)',
                            color: 'var(--on-signal)',
                          }}
                        >
                          {cert.year}
                        </span>
                        <span
                          className="font-mono-tech text-xs font-semibold"
                          style={{ color: 'var(--muted)' }}
                        >
                          {cert.issuer}
                        </span>
                      </div>

                      <h3 className="mt-2 font-pixel text-[26px] sm:text-[28px] leading-[1.05]">
                        {cert.title}
                      </h3>

                      <p
                        className="mt-1 text-sm leading-[1.55]"
                        style={{ color: 'var(--body)' }}
                      >
                        {cert.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-5 border-t-2 border-dashed" style={{ borderColor: 'var(--ink)' }}>
                <button
                  type="button"
                  onClick={() => setShowAllCerts((prev) => !prev)}
                  aria-expanded={showAllCerts}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 border-2 font-mono-tech text-xs font-bold uppercase tracking-[0.07em] cursor-pointer sx-btn-press"
                  style={{
                    backgroundColor: 'var(--ink)',
                    borderColor: 'var(--ink)',
                    color: 'var(--signal-hi)',
                    boxShadow: '4px 4px 0 var(--signal)',
                  }}
                >
                  {showAllCerts ? (
                    <>
                      <span>Show featured (4)</span>
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>Show all {CERTIFICATIONS.length} certifications</span>
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
