import React from 'react';

interface SectionBadgeProps {
  index: string;
  label: string;
  dark?: boolean;
}

export function SectionBadge({ index, label, dark = false }: SectionBadgeProps) {
  return (
    <p className="inline-flex items-center gap-2.5 font-mono-tech text-xs font-semibold tracking-[0.08em] uppercase mb-4">
      <span
        className="inline-block px-2 py-1 leading-none"
        style={{
          backgroundColor: 'var(--signal)',
          color: 'var(--on-signal)',
        }}
      >
        {index}
      </span>
      <span style={{ color: dark ? 'var(--fg-dark)' : 'var(--ink)' }}>
        {label}
      </span>
    </p>
  );
}
