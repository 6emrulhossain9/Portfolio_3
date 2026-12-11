'use client';

import React, { useState } from 'react';
import {
  SKILL_GROUPS,
  KEYBOARD_KEYS,
  type SkillKeyItem,
} from '@/lib/portfolio-data';
import { findKeyBySkillName } from '@/lib/portfolio-utils';
import { SectionBadge } from './SectionBadge';
import { MechanicalKeyboard } from './MechanicalKeyboard';

interface SkillsSectionProps {
  onSelectKey: (key: SkillKeyItem) => void;
}

export function SkillsSection({ onSelectKey }: SkillsSectionProps) {
  const [hoveredKeyId, setHoveredKeyId] = useState<string | null>(null);

  return (
    <section
      id="skills"
      className="sx-grid-dark border-b-2 py-20 md:py-28"
      style={{ borderColor: 'var(--border-dark)' }}
    >
      <div className="sx-container">
        <SectionBadge index="[02]" label="Skills" dark />

        <h2 className="sx-sec-heading max-w-[18ch]">What I work with</h2>

        <p
          className="mt-4 max-w-[54ch] text-base sm:text-[17px] leading-[1.6]"
          style={{ color: 'var(--body-dark)' }}
        >
          Every tool below comes directly from my hands-on security labs, AWS
          cloud defense practice, and shipped software projects. Click any skill
          or press a key on the board to see how I use it.
        </p>

        {/* Asymmetric 2-Zone Layout Matching ops.siamparvez.com */}
        <div className="mt-12 grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          {/* Left 5 Categorized Skill Cards */}
          <ul className="xl:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SKILL_GROUPS.map((group, idx) => {
              const isFullRow = idx === SKILL_GROUPS.length - 1;
              return (
                <li
                  key={group.index}
                  className={`border p-5 flex flex-col gap-4 ${
                    isFullRow ? 'sm:col-span-2' : ''
                  }`}
                  style={{
                    borderColor: 'var(--border-dark)',
                    backgroundColor: 'rgba(245, 245, 240, 0.025)',
                  }}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-2.5 min-w-0">
                      <span
                        className="font-mono-tech text-xs"
                        style={{ color: 'var(--muted-dark)' }}
                      >
                        {group.index}
                      </span>
                      <h3 className="font-pixel text-[26px] leading-[1.05] tracking-[0.02em]">
                        {group.title}
                      </h3>
                    </div>
                    <span
                      aria-label={`${group.skills.length} skills`}
                      className="font-mono-tech text-xs font-semibold shrink-0"
                      style={{ color: 'var(--signal-hi)' }}
                    >
                      ×{group.skills.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const matchedKey = findKeyBySkillName(KEYBOARD_KEYS, skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          onMouseEnter={() =>
                            setHoveredKeyId(matchedKey?.id ?? null)
                          }
                          onMouseLeave={() => setHoveredKeyId(null)}
                          onClick={() => {
                            if (matchedKey) {
                              onSelectKey(matchedKey);
                            }
                          }}
                          className="min-h-[34px] px-3 py-1.5 border font-mono-tech text-xs transition-colors cursor-pointer whitespace-nowrap hover:border-[var(--signal)] hover:text-[var(--signal-hi)]"
                          style={{
                            borderColor:
                              matchedKey && hoveredKeyId === matchedKey.id
                                ? 'var(--signal)'
                                : 'var(--border-dark)',
                            color: 'var(--fg-dark)',
                            backgroundColor:
                              matchedKey && hoveredKeyId === matchedKey.id
                                ? 'rgba(255, 74, 28, 0.14)'
                                : 'transparent',
                          }}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Right Panel: 06 The Whole Board x60 */}
          <div
            className="xl:col-span-6 border p-5 sm:p-6 flex flex-col justify-start"
            style={{
              borderColor: 'var(--border-dark)',
              backgroundColor: 'rgba(245, 245, 240, 0.025)',
            }}
          >
            <div className="xl:sticky xl:top-24 flex flex-col gap-6">
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className="font-mono-tech text-xs"
                      style={{ color: 'var(--muted-dark)' }}
                    >
                      06
                    </span>
                    <h3 className="font-pixel text-[28px] leading-[1.05] tracking-[0.02em]">
                      The whole board
                    </h3>
                  </div>
                  <span
                    className="font-mono-tech text-xs font-semibold"
                    style={{ color: 'var(--signal-hi)' }}
                  >
                    ×{KEYBOARD_KEYS.length}
                  </span>
                </div>

                <p
                  className="mt-2 font-mono-tech text-xs uppercase tracking-[0.06em]"
                  style={{ color: 'var(--muted-dark)' }}
                >
                  Type on your keyboard, or click / tap any key to inspect how I use it
                </p>
              </div>

              <MechanicalKeyboard
                variant="skills"
                highlightedKeyId={hoveredKeyId}
                onInspectKey={onSelectKey}
                enablePhysicalTyping
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
