'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X, Terminal, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IDENTITY, NAV_LINKS } from '@/lib/portfolio-data';

export function Header() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -60% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className="sticky top-0 z-50 border-b-2 transition-colors"
      style={{
        backgroundColor: 'var(--bone)',
        borderColor: 'var(--ink)',
      }}
    >
      <div className="sx-container flex h-[68px] items-center justify-between gap-8">
        {/* Zone 1: Brand mark (single-line, crisp brutalist emblem) */}
        <a
          href="#top"
          aria-label={`${IDENTITY.fullName}, back to top`}
          className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0"
        >
          <span
            className="grid h-9 w-9 place-items-center transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--ink)',
              color: 'var(--fg-dark)',
              boxShadow: '3px 3px 0 var(--signal)',
            }}
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-pixel text-[26px] leading-none tracking-[0.03em] uppercase">
            {IDENTITY.brandMark}
          </span>
        </a>

        {/* Zone 2: Primary section navigation (desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.sectionId;
            return (
              <a
                key={link.sectionId}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className="relative font-pixel text-[21px] leading-none tracking-[0.04em] uppercase whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[var(--signal)]"
                style={{
                  color: isActive ? 'var(--signal)' : 'var(--ink)',
                }}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px]"
                    style={{ backgroundColor: 'var(--signal)' }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA on desktop + Menu toggle on mobile */}
        <div className="flex items-center shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 min-h-[40px] px-4 py-2 border-2 font-mono-tech text-xs font-bold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 sx-btn-press"
            style={{
              backgroundColor: 'var(--ink)',
              borderColor: 'var(--ink)',
              color: 'var(--signal-hi)',
              boxShadow: '4px 4px 0 var(--signal)',
            }}
          >
            <span>Get in touch</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center gap-2 min-h-[44px] min-w-[44px] px-3.5 border-2 font-mono-tech text-xs font-bold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--ink)',
              borderColor: 'var(--ink)',
              color: 'var(--signal-hi)',
              boxShadow: '3px 3px 0 var(--signal)',
            }}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
            className="md:hidden border-t-2"
            style={{
              backgroundColor: 'var(--ink)',
              borderColor: 'var(--ink)',
              color: 'var(--fg-dark)',
            }}
          >
            <nav
              aria-label="Mobile navigation"
              className="sx-container flex flex-col py-5 gap-1"
            >
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.sectionId}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between min-h-[46px] px-3 py-2 border-b font-pixel text-2xl uppercase tracking-[0.04em] transition-colors hover:text-[var(--signal-hi)]"
                  style={{ borderColor: 'var(--border-dark)' }}
                >
                  <span>{link.label}</span>
                  <span className="font-mono-tech text-xs opacity-60">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href={`mailto:${IDENTITY.email}`}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 flex-1 min-h-[44px] px-4 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.08em]"
                  style={{
                    backgroundColor: 'var(--signal)',
                    color: 'var(--on-signal)',
                  }}
                >
                  <span>Email Emrul</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
