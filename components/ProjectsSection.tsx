'use client';

import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { motion } from 'motion/react';
import {
  PROJECTS,
  type ProjectFilter,
  type ProjectItem,
} from '@/lib/portfolio-data';
import { filterProjects } from '@/lib/portfolio-utils';
import { SectionBadge } from './SectionBadge';

const FILTER_OPTIONS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web Apps' },
  { id: 'systems', label: 'Systems' },
  { id: 'security', label: 'Security' },
];

const BACKDROP_COLORS: Record<
  ProjectItem['backdropTone'],
  { bg: string; halftoneLight: boolean }
> = {
  signal: { bg: 'var(--signal)', halftoneLight: false },
  charcoal: { bg: '#20201e', halftoneLight: true },
  status: { bg: 'var(--status)', halftoneLight: false },
  cobalt: { bg: '#2563eb', halftoneLight: true },
  amber: { bg: '#d97706', halftoneLight: false },
};

function ProjectPreviewPane({ project }: { project: ProjectItem }) {
  const palette = BACKDROP_COLORS[project.backdropTone];

  return (
    <div
      className={`relative flex flex-col justify-center p-6 sm:p-9 ${
        palette.halftoneLight ? 'sx-halftone-light' : 'sx-halftone'
      } ${
        project.featured
          ? 'border-b-2 lg:border-b-0 lg:border-r-2 min-h-[290px] lg:min-h-[380px]'
          : 'border-b-2 min-h-[250px]'
      }`}
      style={{
        backgroundColor: palette.bg,
        borderColor: 'var(--ink)',
      }}
    >
      {/* Embedded Terminal Window */}
      <div
        className="w-full border-2 p-4 sm:p-5 font-mono-tech text-xs sm:text-[13px]"
        style={{
          backgroundColor: 'var(--ink)',
          borderColor: 'var(--ink)',
          color: 'var(--fg-dark)',
          boxShadow: '6px 6px 0 rgba(17, 17, 16, 0.35)',
        }}
      >
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b" style={{ borderColor: 'var(--border-dark)' }}>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5" style={{ backgroundColor: 'var(--signal)' }} />
            <span className="h-2.5 w-2.5 bg-[#eab308]" />
            <span className="h-2.5 w-2.5" style={{ backgroundColor: 'var(--status)' }} />
          </div>
          <span className="text-[11px] truncate" style={{ color: 'var(--muted-dark)' }}>
            {project.terminalTitle}
          </span>
        </div>

        <div className="space-y-2">
          {project.terminalLines.map((line, i) => {
            const prefixColor =
              line.highlight === 'signal'
                ? 'var(--signal-hi)'
                : line.highlight === 'status'
                  ? 'var(--status)'
                  : 'var(--muted-dark)';
            return (
              <div
                key={`${project.id}-line-${i}`}
                className="flex items-baseline justify-between gap-3"
              >
                <div className="flex items-baseline gap-2 min-w-0">
                  {line.prefix && (
                    <span
                      className="font-bold shrink-0"
                      style={{ color: prefixColor }}
                    >
                      {line.prefix}
                    </span>
                  )}
                  <span
                    className="truncate"
                    style={{
                      color:
                        line.highlight === 'signal'
                          ? 'var(--signal-hi)'
                          : 'var(--fg-dark)',
                    }}
                  >
                    {line.text}
                  </span>
                </div>
                {line.meta && (
                  <span
                    className="text-[11px] shrink-0"
                    style={{ color: 'var(--muted-dark)' }}
                  >
                    {line.meta}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Category Corner Stamp */}
      <span
        className="self-end mt-4 px-2.5 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em]"
        style={{
          backgroundColor: 'var(--ink)',
          color: 'var(--fg-dark)',
        }}
      >
        {project.categoryLabel}
      </span>
    </div>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const visibleProjects = filterProjects(PROJECTS, activeFilter);

  return (
    <section
      id="work"
      className="sx-grid-light border-b-2 py-20 md:py-28"
      style={{ borderColor: 'var(--ink)' }}
    >
      <div className="sx-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <SectionBadge index="[04]" label="Work" />
            <h2 className="sx-sec-heading max-w-[24ch]">
              Things I&apos;ve built
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className="min-h-[42px] px-4 py-2 border-2 font-mono-tech text-xs font-bold uppercase tracking-[0.07em] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                  style={{
                    borderColor: 'var(--ink)',
                    backgroundColor: isSelected ? 'var(--ink)' : 'var(--surface)',
                    color: isSelected ? 'var(--signal-hi)' : 'var(--ink)',
                    boxShadow: isSelected ? '3px 3px 0 var(--signal)' : 'none',
                  }}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        {visibleProjects.length === 0 ? (
          <div
            className="mt-12 border-2 p-10 text-center"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--ink)',
              boxShadow: '6px 6px 0 var(--ink)',
            }}
          >
            <p className="font-pixel text-3xl">No matching projects</p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="mt-4 min-h-[42px] px-5 py-2 border-2 font-mono-tech text-xs font-bold uppercase cursor-pointer"
              style={{
                backgroundColor: 'var(--ink)',
                borderColor: 'var(--ink)',
                color: 'var(--signal-hi)',
              }}
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-7">
            {visibleProjects.map((project, idx) => {
              const isFeaturedCard =
                activeFilter === 'all' && Boolean(project.featured);

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.05,
                    ease: [0.2, 0.8, 0.2, 1],
                  }}
                  className={`border-2 sx-lift flex flex-col overflow-hidden ${
                    isFeaturedCard
                      ? 'lg:col-span-2 lg:grid lg:grid-cols-2'
                      : ''
                  }`}
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--ink)',
                    boxShadow: '8px 8px 0 var(--ink)',
                  }}
                >
                  <ProjectPreviewPane project={{ ...project, featured: isFeaturedCard }} />

                  {/* Project Details Column */}
                  <div
                    className={`flex flex-col flex-1 gap-3.5 ${
                      isFeaturedCard ? 'p-7 sm:p-10' : 'p-6 sm:p-7'
                    }`}
                  >
                    <div>
                      <h3 className="font-pixel text-[38px] sm:text-[44px] leading-[0.94] uppercase tracking-[0.02em]">
                        {project.title}
                      </h3>
                      <p
                        className="mt-1.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.07em]"
                        style={{ color: 'var(--muted)' }}
                      >
                        {project.subtitle}
                      </p>
                    </div>

                    <p
                      className="text-[15.5px] leading-[1.6]"
                      style={{ color: 'var(--body)' }}
                    >
                      {project.description}
                    </p>

                    <ul className="mt-1 space-y-2 text-sm sm:text-[15px]">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-2.5 w-2.5 shrink-0 border"
                            style={{
                              backgroundColor: 'var(--signal)',
                              borderColor: 'var(--ink)',
                            }}
                          />
                          <span style={{ color: 'var(--ink)' }}>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Stack Metadata + External Link Row */}
                    <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-4 border-t" style={{ borderColor: 'rgba(17, 17, 16, 0.14)' }}>
                      <p
                        className="font-mono-tech text-xs"
                        style={{ color: 'var(--muted)' }}
                      >
                        {project.stack.join(' · ')}
                      </p>

                      <div className="flex items-center gap-2.5">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 border-2 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] whitespace-nowrap shrink-0 sx-btn-press"
                            style={{
                              backgroundColor: 'var(--ink)',
                              borderColor: 'var(--ink)',
                              color: 'var(--signal-hi)',
                              boxShadow: '3px 3px 0 var(--signal)',
                            }}
                          >
                            <span>Live site</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}

                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 border-2 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] whitespace-nowrap shrink-0 sx-btn-press"
                            style={{
                              backgroundColor: 'var(--surface)',
                              borderColor: 'var(--ink)',
                              color: 'var(--ink)',
                              boxShadow: '3px 3px 0 var(--ink)',
                            }}
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{project.linkNote ?? 'GitHub'}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
