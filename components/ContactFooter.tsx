'use client';

import React, { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  Instagram,
  Phone,
  AtSign,
} from 'lucide-react';
import { IDENTITY, type SkillKeyItem } from '@/lib/portfolio-data';
import { SectionBadge } from './SectionBadge';
import { MechanicalKeyboard } from './MechanicalKeyboard';

interface ContactFooterProps {
  onSelectKey: (key: SkillKeyItem) => void;
}

export function ContactFooter({ onSelectKey }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const socialLinks = [
    {
      label: 'GitHub',
      href: IDENTITY.githubUrl,
      icon: <Github className="h-4 w-4" aria-hidden="true" />,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: IDENTITY.linkedinUrl,
      icon: <Linkedin className="h-4 w-4" aria-hidden="true" />,
      external: true,
    },
    {
      label: 'Instagram',
      href: IDENTITY.instagramUrl,
      icon: <Instagram className="h-4 w-4" aria-hidden="true" />,
      external: true,
    },
    {
      label: 'X (Twitter)',
      href: IDENTITY.xUrl,
      icon: <AtSign className="h-4 w-4" aria-hidden="true" />,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${IDENTITY.email}`,
      icon: <Mail className="h-4 w-4" aria-hidden="true" />,
      external: false,
    },
  ];

  return (
    <footer id="contact" className="sx-grid-dark pt-20 pb-14 md:pt-28 md:pb-16">
      <div className="sx-container">
        <SectionBadge index="[08]" label="Contact" dark />

        {/* Main Closing Grid: Copy + Email CTA Left, Tilted Keyboard Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col items-start">
            <h2 className="font-pixel text-[clamp(48px,6.4vw,96px)] leading-[0.9] uppercase tracking-[0.01em]">
              Let&apos;s build something{' '}
              <span style={{ color: 'var(--signal)' }}>secure.</span>
            </h2>

            <p
              className="mt-6 max-w-[48ch] text-base sm:text-[17px] leading-[1.6]"
              style={{ color: 'var(--body-dark)' }}
            >
              Cybersecurity labs, cloud monitoring, and modern web engineering
              from {IDENTITY.location}. Open to internships, security
              collaborations, and engineering opportunities.
            </p>

            {/* Primary Email CTA + Copy Button */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${IDENTITY.email}`}
                className="inline-flex items-center gap-2.5 min-h-[52px] px-6 py-3 font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.07em] whitespace-nowrap shrink-0 sx-btn-press"
                style={{
                  backgroundColor: 'var(--signal)',
                  color: 'var(--on-signal)',
                  boxShadow: '5px 5px 0 var(--fg-dark)',
                }}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{IDENTITY.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
                className="inline-flex items-center gap-2 min-h-[52px] px-4 py-3 border-2 font-mono-tech text-xs font-bold uppercase tracking-[0.07em] whitespace-nowrap shrink-0 cursor-pointer sx-btn-press"
                style={{
                  borderColor: 'var(--fg-dark)',
                  color: 'var(--fg-dark)',
                  backgroundColor: 'transparent',
                }}
              >
                {copied ? (
                  <>
                    <Check
                      className="h-4 w-4"
                      style={{ color: 'var(--status)' }}
                      aria-hidden="true"
                    />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={IDENTITY.phoneHref}
              className="mt-5 inline-flex items-center gap-2 font-mono-tech text-xs transition-colors hover:text-[var(--signal-hi)]"
              style={{ color: 'var(--muted-dark)' }}
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{IDENTITY.phone} · {IDENTITY.location}</span>
            </a>
          </div>

          <div className="lg:col-span-6">
            <MechanicalKeyboard variant="footer" onInspectKey={onSelectKey} />
          </div>
        </div>

        {/* Footer Bottom Strip: Socials, Copyright & Exact Required Attribution */}
        <div
          className="mt-16 pt-8 border-t flex flex-col gap-6"
          style={{ borderColor: 'var(--border-dark)' }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <ul className="flex flex-wrap items-center gap-3" aria-label="Social links">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="grid h-11 w-11 place-items-center border-2 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:text-[var(--signal-hi)]"
                    style={{
                      borderColor: 'var(--border-dark)',
                      color: 'var(--fg-dark)',
                      boxShadow: '0 0 0 var(--signal)',
                    }}
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>

            <p
              className="font-mono-tech text-xs"
              style={{ color: 'var(--muted-dark)' }}
            >
              © {IDENTITY.fullName} · {IDENTITY.location}
            </p>
          </div>

          <p
            className="font-mono-tech text-xs"
            style={{ color: 'var(--muted-dark)' }}
          >
            {IDENTITY.attribution.prefix}
            <a
              href={IDENTITY.attribution.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-[var(--signal-hi)]"
              style={{ color: 'var(--fg-dark)' }}
            >
              {IDENTITY.attribution.linkLabel}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
