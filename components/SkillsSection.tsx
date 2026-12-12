'use client';

import React from 'react';
import { Layers, Sparkles, Volume2, VolumeX, ArrowUpRight } from 'lucide-react';
import {
  SKILL_GROUPS,
  KEYBOARD_KEYS,
  type SkillKeyItem,
} from '@/lib/portfolio-data';
import { findKeyBySkillName } from '@/lib/portfolio-utils';
import { SectionBadge } from './SectionBadge';

interface SkillsSectionProps {
  hoveredKeyId: string | null;
  activeBoardKey: SkillKeyItem | null;
  layerExplodeMode: boolean;
  soundEnabled: boolean;
  onHoverKeyId: (id: string | null) => void;
  onToggleLayerExplode: () => void;
  onTriggerScatterWave: () => void;
  onToggleSound: () => void;
  onSelectKey: (key: SkillKeyItem) => void;
}

export function SkillsSection({
  hoveredKeyId,
  activeBoardKey,
  layerExplodeMode,
  soundEnabled,
  onHoverKeyId,
  onToggleLayerExplode,
  onTriggerScatterWave,
  onToggleSound,
  onSelectKey,
}: SkillsSectionProps) {
  const displayKey = activeBoardKey ?? KEYBOARD_KEYS[0];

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
          cloud defense practice, and shipped software projects. Hover any 3D
          keycap for tactile switch audio, type on your board, or single-click
          any keycap to see how I use it.
        </p>

        {/* Asymmetric 2-Zone Layout Matching ops.siamparvez.com */}
        <div className="mt-12 grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          {/* Left 5 Categorized Skill Cards */}
          <ul className="xl:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                            onHoverKeyId(matchedKey?.id ?? null)
                          }
                          onMouseLeave={() => onHoverKeyId(null)}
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

          {/* Right Panel: 06 The Whole Board x84 — Live Three.js 75% 3D Dock */}
          <div
            className="xl:col-span-7 border p-5 sm:p-6 flex flex-col justify-start"
            style={{
              borderColor: 'var(--border-dark)',
              backgroundColor: 'rgba(245, 245, 240, 0.025)',
            }}
          >
            <div className="xl:sticky xl:top-24 flex flex-col gap-5">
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
                    75% · ×{KEYBOARD_KEYS.length}
                  </span>
                </div>

                <p
                  className="mt-2 font-mono-tech text-xs uppercase tracking-[0.06em]"
                  style={{ color: 'var(--muted-dark)' }}
                >
                  Hover for tactile audio, type on your board, or single-click any 3D keycap to inspect
                </p>
              </div>

              {/* Interactive Three.js 4-Layer Controls */}
              <div
                className="flex flex-wrap items-center gap-2 relative z-[45]"
                data-ui-overlay="true"
              >
                <button
                  type="button"
                  onClick={onToggleLayerExplode}
                  aria-pressed={layerExplodeMode}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 border font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] cursor-pointer transition-colors"
                  style={{
                    borderColor: layerExplodeMode
                      ? 'var(--signal)'
                      : 'var(--border-dark)',
                    backgroundColor: layerExplodeMode
                      ? 'var(--signal)'
                      : 'transparent',
                    color: layerExplodeMode
                      ? 'var(--on-signal)'
                      : 'var(--fg-dark)',
                  }}
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{layerExplodeMode ? 'Assemble layers' : 'Explode 4 layers'}</span>
                </button>

                <button
                  type="button"
                  onClick={onTriggerScatterWave}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 border font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] cursor-pointer transition-colors hover:border-[var(--signal)] hover:text-[var(--signal-hi)]"
                  style={{
                    borderColor: 'var(--border-dark)',
                    color: 'var(--fg-dark)',
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Scatter wave</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleSound}
                  aria-pressed={soundEnabled}
                  aria-label={soundEnabled ? 'Mute mechanical key audio' : 'Enable mechanical key audio'}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 border font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] cursor-pointer transition-colors hover:border-[var(--signal)]"
                  style={{
                    borderColor: 'var(--border-dark)',
                    color: soundEnabled ? 'var(--status)' : 'var(--muted-dark)',
                  }}
                >
                  {soundEnabled ? (
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{soundEnabled ? 'Audio on' : 'Audio off'}</span>
                </button>
              </div>

              {/* Dedicated Transparent Landing Stage for the Fixed 3D Three.js Keyboard */}
              <div
                id="kbd-slot-skills"
                data-testid="kbd-slot-skills"
                aria-label="Interactive 3D 75% mechanical keyboard stage"
                className="w-full h-[290px] sm:h-[370px] xl:h-[430px] relative"
              />

              {/* Live Tactile Readout + 1-Click Key Inspector */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 border font-mono-tech text-xs relative z-[45]"
                data-ui-overlay="true"
                style={{
                  borderColor: 'var(--border-dark)',
                  backgroundColor: 'rgba(17, 17, 16, 0.72)',
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="px-1.5 py-0.5 font-bold shrink-0"
                    style={{
                      backgroundColor: 'var(--signal)',
                      color: 'var(--on-signal)',
                    }}
                  >
                    {displayKey.keyLabel}
                  </span>
                  <span
                    className="font-semibold truncate"
                    style={{ color: 'var(--fg-dark)' }}
                  >
                    {displayKey.name}
                  </span>
                  <span
                    className="hidden sm:inline truncate"
                    style={{ color: 'var(--muted-dark)' }}
                  >
                    · {displayKey.category}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectKey(displayKey)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 border font-bold uppercase tracking-[0.06em] cursor-pointer shrink-0 transition-colors hover:bg-[var(--fg-dark)] hover:text-[var(--ink)]"
                  style={{
                    borderColor: 'var(--border-dark)',
                    color: 'var(--signal-hi)',
                  }}
                >
                  <span>Inspect</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
