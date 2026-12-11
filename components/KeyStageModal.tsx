'use client';

import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { KEYBOARD_KEYS, type SkillKeyItem } from '@/lib/portfolio-data';
import { getAdjacentKey, findKeyBySkillName } from '@/lib/portfolio-utils';

interface KeyStageModalProps {
  selectedKey: SkillKeyItem | null;
  onClose: () => void;
  onSelectKey: (key: SkillKeyItem) => void;
}

export function KeyStageModal({
  selectedKey,
  onClose,
  onSelectKey,
}: KeyStageModalProps) {
  useEffect(() => {
    if (!selectedKey) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onSelectKey(getAdjacentKey(KEYBOARD_KEYS, selectedKey.id, 1));
      } else if (e.key === 'ArrowLeft') {
        onSelectKey(getAdjacentKey(KEYBOARD_KEYS, selectedKey.id, -1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedKey, onClose, onSelectKey]);

  const currentIndex = selectedKey
    ? KEYBOARD_KEYS.findIndex((k) => k.id === selectedKey.id) + 1
    : 0;

  return (
    <AnimatePresence>
      {selectedKey && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="keystage-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/75"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[780px] max-h-[90vh] overflow-y-auto border-2"
            style={{
              backgroundColor: 'var(--ink)',
              borderColor: 'var(--fg-dark)',
              color: 'var(--fg-dark)',
              boxShadow: '10px 10px 0 var(--signal)',
            }}
          >
            {/* Modal Header */}
            <div
              className="flex items-center justify-between gap-4 px-5 py-4 border-b"
              style={{ borderColor: 'var(--border-dark)' }}
            >
              <div className="flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.08em]">
                <span
                  className="px-2 py-0.5 font-bold"
                  style={{
                    backgroundColor: 'var(--signal)',
                    color: 'var(--on-signal)',
                  }}
                >
                  KEY {String(currentIndex).padStart(2, '0')} / {KEYBOARD_KEYS.length}
                </span>
                <span style={{ color: 'var(--body-dark)' }}>
                  {selectedKey.category}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close skill key details"
                className="grid h-10 w-10 place-items-center border cursor-pointer transition-colors hover:bg-[var(--fg-dark)] hover:text-[var(--ink)]"
                style={{ borderColor: 'var(--border-dark)' }}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-[150px_minmax(0,1fr)] gap-7 items-start">
              {/* Enlarged Sculpted Keycap */}
              <div className="flex flex-col items-center gap-3">
                <div
                  className="grid h-32 w-32 place-items-center rounded-xl border-2 font-pixel text-4xl uppercase tracking-[0.04em]"
                  style={{
                    backgroundColor: 'var(--signal)',
                    borderColor: 'var(--fg-dark)',
                    color: 'var(--on-signal)',
                    boxShadow: '0 8px 0 rgba(245, 245, 240, 0.2)',
                  }}
                >
                  {selectedKey.shortTag}
                </div>
                <span
                  className="font-mono-tech text-xs"
                  style={{ color: 'var(--muted-dark)' }}
                >
                  Physical key [{selectedKey.keyLabel}]
                </span>
              </div>

              {/* Detail Column */}
              <div>
                <h3
                  id="keystage-title"
                  className="font-pixel text-4xl sm:text-5xl leading-[0.95] tracking-[0.02em]"
                >
                  {selectedKey.name}
                </h3>

                <p
                  className="mt-3 text-base leading-[1.6]"
                  style={{ color: 'var(--body-dark)' }}
                >
                  {selectedKey.summary}
                </p>

                <div className="mt-6">
                  <p
                    className="font-mono-tech text-xs uppercase tracking-[0.08em] mb-3"
                    style={{ color: 'var(--signal-hi)' }}
                  >
                    How I use it
                  </p>
                  <ul className="space-y-2.5 text-sm sm:text-[15px]">
                    {selectedKey.usage.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <ArrowRight
                          className="h-4 w-4 mt-1 shrink-0"
                          style={{ color: 'var(--signal)' }}
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Related Tools Jump Links */}
                {selectedKey.related.length > 0 && (
                  <div className="mt-6 pt-5 border-t" style={{ borderColor: 'var(--border-dark)' }}>
                    <p
                      className="font-mono-tech text-[11px] uppercase tracking-[0.08em] mb-2.5"
                      style={{ color: 'var(--muted-dark)' }}
                    >
                      Paired with
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedKey.related.map((rel) => {
                        const match = findKeyBySkillName(KEYBOARD_KEYS, rel);
                        if (!match) {
                          return (
                            <span
                              key={rel}
                              className="font-mono-tech text-xs px-2.5 py-1 border"
                              style={{
                                borderColor: 'var(--border-dark)',
                                color: 'var(--body-dark)',
                              }}
                            >
                              {rel}
                            </span>
                          );
                        }
                        return (
                          <button
                            key={rel}
                            type="button"
                            onClick={() => onSelectKey(match)}
                            className="font-mono-tech text-xs px-3 py-1.5 border cursor-pointer transition-colors hover:bg-[var(--fg-dark)] hover:text-[var(--ink)]"
                            style={{
                              borderColor: 'var(--border-dark)',
                              color: 'var(--fg-dark)',
                            }}
                          >
                            {rel}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Prev/Next Navigation */}
            <div
              className="flex items-center justify-between gap-4 px-5 py-3.5 border-t font-mono-tech text-xs"
              style={{ borderColor: 'var(--border-dark)' }}
            >
              <button
                type="button"
                onClick={() =>
                  onSelectKey(getAdjacentKey(KEYBOARD_KEYS, selectedKey.id, -1))
                }
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 border cursor-pointer transition-colors hover:bg-[var(--fg-dark)] hover:text-[var(--ink)]"
                style={{ borderColor: 'var(--border-dark)' }}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous key</span>
              </button>

              <span className="hidden sm:inline" style={{ color: 'var(--muted-dark)' }}>
                Use ← / → arrows or Esc
              </span>

              <button
                type="button"
                onClick={() =>
                  onSelectKey(getAdjacentKey(KEYBOARD_KEYS, selectedKey.id, 1))
                }
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 border cursor-pointer transition-colors hover:bg-[var(--fg-dark)] hover:text-[var(--ink)]"
                style={{ borderColor: 'var(--border-dark)' }}
              >
                <span>Next key</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
