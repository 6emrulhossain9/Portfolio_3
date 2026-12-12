'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { ArrowUp, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { THEME_PRESETS, type ThemePreset } from '@/lib/portfolio-data';
import { getContrastInkForHex, isValidHexColor } from '@/lib/portfolio-utils';

const STORAGE_KEY = 'emrul-portfolio-theme-v1';

interface ThemeState {
  presetId: string;
  bone: string;
  ink: string;
  signal: string;
  status: string;
}

const DEFAULT_THEME: ThemeState = {
  presetId: THEME_PRESETS[0].id,
  bone: THEME_PRESETS[0].bone,
  ink: THEME_PRESETS[0].ink,
  signal: THEME_PRESETS[0].signal,
  status: THEME_PRESETS[0].status,
};

function applyThemeToRoot(theme: ThemeState) {
  const root = document.documentElement;
  root.style.setProperty('--bone', theme.bone);
  root.style.setProperty('--ink', theme.ink);
  root.style.setProperty('--signal', theme.signal);
  root.style.setProperty('--status', theme.status);
  root.style.setProperty('--on-signal', getContrastInkForHex(theme.signal));
}

export function FloatingControls() {
  const [showTop, setShowTop] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeState>(DEFAULT_THEME);

  useEffect(() => {
    let cancelled = false;
    const frameId = window.requestAnimationFrame(() => {
      if (cancelled) return;
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<ThemeState>;
          if (
            parsed.bone &&
            parsed.ink &&
            parsed.signal &&
            isValidHexColor(parsed.bone) &&
            isValidHexColor(parsed.ink) &&
            isValidHexColor(parsed.signal)
          ) {
            const hydrated: ThemeState = {
              presetId: parsed.presetId ?? 'custom',
              bone: parsed.bone,
              ink: parsed.ink,
              signal: parsed.signal,
              status:
                parsed.status && isValidHexColor(parsed.status)
                  ? parsed.status
                  : DEFAULT_THEME.status,
            };
            applyThemeToRoot(hydrated);
            setTheme(hydrated);
          }
        }
      } catch {
        // Ignore storage read errors in restricted iframes
      }
    });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && panelOpen) {
        setPanelOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [panelOpen]);

  const updateTheme = useCallback((next: ThemeState) => {
    setTheme(next);
    applyThemeToRoot(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const handleSelectPreset = (preset: ThemePreset) => {
    updateTheme({
      presetId: preset.id,
      bone: preset.bone,
      ink: preset.ink,
      signal: preset.signal,
      status: preset.status,
    });
  };

  const handleCustomColor = (field: 'bone' | 'ink' | 'signal', value: string) => {
    if (!isValidHexColor(value)) return;
    updateTheme({
      ...theme,
      presetId: 'custom',
      [field]: value,
    });
  };

  const activePresetLabel =
    THEME_PRESETS.find((p) => p.id === theme.presetId)?.name ?? 'Custom palette';

  return (
    <div
      data-ui-overlay="true"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[60] flex flex-col items-end gap-2.5"
    >
      {/* Theme Customizer Popover Panel */}
      <AnimatePresence>
        {panelOpen && (
          <motion.div
            role="dialog"
            aria-label="Theme customizer"
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.2, 0.8, 0.2, 1] }}
            className="w-[min(320px,calc(100vw-32px))] max-h-[min(70vh,520px)] overflow-y-auto border-2 p-3.5"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--ink)',
              color: 'var(--ink)',
              boxShadow: '6px 6px 0 var(--ink)',
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <p className="font-mono-tech text-[11px] font-semibold truncate">
                Theme · {activePresetLabel}
              </p>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => updateTheme(DEFAULT_THEME)}
                  aria-label="Reset theme to default"
                  className="grid h-7 w-7 place-items-center border cursor-pointer hover:bg-[var(--ink)] hover:text-[var(--fg-dark)]"
                  style={{ borderColor: 'var(--ink)' }}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setPanelOpen(false)}
                  aria-label="Close theme customizer"
                  className="grid h-7 w-7 place-items-center border cursor-pointer hover:bg-[var(--ink)] hover:text-[var(--fg-dark)]"
                  style={{ borderColor: 'var(--ink)' }}
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Custom Color Inputs */}
            <fieldset
              className="border border-dashed p-2.5 mb-3 space-y-2"
              style={{ borderColor: 'var(--ink)' }}
            >
              <legend className="px-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em]">
                Custom
              </legend>

              {(
                [
                  { id: 'bone', label: 'Background' },
                  { id: 'ink', label: 'Ink' },
                  { id: 'signal', label: 'Accent' },
                ] as const
              ).map((item) => (
                <label
                  key={item.id}
                  className="flex items-center gap-2.5 text-xs font-semibold cursor-pointer"
                >
                  <input
                    type="color"
                    value={theme[item.id]}
                    onChange={(e) => handleCustomColor(item.id, e.target.value)}
                    className="h-6 w-9 border cursor-pointer bg-transparent p-0"
                    style={{ borderColor: 'var(--ink)' }}
                  />
                  <span>{item.label}</span>
                  <code className="ml-auto font-mono-tech text-[11px] opacity-70">
                    {theme[item.id]}
                  </code>
                </label>
              ))}
            </fieldset>

            {/* Preset Palette List */}
            <ul className="space-y-1.5">
              {THEME_PRESETS.map((preset) => {
                const isSelected = theme.presetId === preset.id;
                return (
                  <li key={preset.id}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectPreset(preset)}
                      className="w-full flex items-center gap-3 px-2.5 py-2 border text-left text-xs font-semibold cursor-pointer transition-colors"
                      style={{
                        borderColor: isSelected ? 'var(--ink)' : 'transparent',
                        backgroundColor: isSelected ? 'var(--bone)' : 'transparent',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="inline-flex border shrink-0"
                        style={{ borderColor: 'var(--ink)' }}
                      >
                        <span
                          className="h-5 w-3.5"
                          style={{ backgroundColor: preset.bone }}
                        />
                        <span
                          className="h-5 w-3.5"
                          style={{ backgroundColor: preset.ink }}
                        />
                        <span
                          className="h-5 w-3.5"
                          style={{ backgroundColor: preset.signal }}
                        />
                        <span
                          className="h-5 w-3.5"
                          style={{ backgroundColor: preset.status }}
                        />
                      </span>
                      <span className="truncate">{preset.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="grid h-11 w-11 place-items-center border-2 cursor-pointer sx-btn-press"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--ink)',
              color: 'var(--ink)',
              boxShadow: '4px 4px 0 var(--ink)',
            }}
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Theme Switcher Toggle Button */}
      <button
        type="button"
        onClick={() => setPanelOpen((prev) => !prev)}
        aria-expanded={panelOpen}
        aria-label="Toggle theme customizer"
        className="inline-flex items-center gap-2 min-h-[44px] px-3.5 border-2 font-mono-tech text-xs font-bold uppercase tracking-[0.08em] cursor-pointer sx-btn-press"
        style={{
          backgroundColor: 'var(--ink)',
          borderColor: 'var(--ink)',
          color: 'var(--fg-dark)',
          boxShadow: '4px 4px 0 var(--signal)',
        }}
      >
        <span
          aria-hidden="true"
          className="h-3 w-3 border-2"
          style={{
            backgroundColor: 'var(--signal)',
            borderColor: 'var(--fg-dark)',
          }}
        />
        <span className="hidden sm:inline">Theme</span>
      </button>
    </div>
  );
}
