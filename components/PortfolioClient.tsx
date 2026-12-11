'use client';

import React, { useState, useCallback } from 'react';
import type { SkillKeyItem } from '@/lib/portfolio-data';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { PrincipleBanner } from './PrincipleBanner';
import { TrackRecordSection } from './TrackRecordSection';
import { SkillsSection } from './SkillsSection';
import { FocusAreasSection } from './FocusAreasSection';
import { ProjectsSection } from './ProjectsSection';
import { ExperienceSection } from './ExperienceSection';
import { EducationSection } from './EducationSection';
import { RecognitionSection } from './RecognitionSection';
import { ContactFooter } from './ContactFooter';
import { KeyStageModal } from './KeyStageModal';
import { FloatingControls } from './FloatingControls';

export function PortfolioClient() {
  const [selectedKey, setSelectedKey] = useState<SkillKeyItem | null>(null);

  const handleSelectKey = useCallback((key: SkillKeyItem) => {
    setSelectedKey(key);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedKey(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-xs focus:font-bold focus:uppercase"
        style={{
          backgroundColor: 'var(--ink)',
          color: 'var(--signal-hi)',
        }}
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <HeroSection onSelectKey={handleSelectKey} />
        <PrincipleBanner />
        <TrackRecordSection />
        <SkillsSection onSelectKey={handleSelectKey} />
        <FocusAreasSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <RecognitionSection />
      </main>

      <ContactFooter onSelectKey={handleSelectKey} />

      <KeyStageModal
        selectedKey={selectedKey}
        onClose={handleCloseModal}
        onSelectKey={handleSelectKey}
      />

      <FloatingControls />
    </div>
  );
}
