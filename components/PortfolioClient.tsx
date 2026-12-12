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
import { PortfolioLoader } from './PortfolioLoader';
import { KeyboardStage3D } from './KeyboardStage3D';
import { SmoothScrollProvider } from './SmoothScrollProvider';

export function PortfolioClient() {
  const [selectedKey, setSelectedKey] = useState<SkillKeyItem | null>(null);
  const [hoveredKeyId, setHoveredKeyId] = useState<string | null>(null);
  const [activeBoardKey, setActiveBoardKey] = useState<SkillKeyItem | null>(
    null
  );
  const [sceneReady, setSceneReady] = useState<boolean>(false);
  const [bootComplete, setBootComplete] = useState<boolean>(false);
  const [layerExplodeMode, setLayerExplodeMode] = useState<boolean>(false);
  const [scatterPulseSeed, setScatterPulseSeed] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const handleSelectKey = useCallback((key: SkillKeyItem) => {
    setSelectedKey(key);
    setActiveBoardKey(key);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedKey(null);
  }, []);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleBootComplete = useCallback(() => {
    setBootComplete(true);
  }, []);

  const handleToggleLayerExplode = useCallback(() => {
    setLayerExplodeMode((prev) => !prev);
  }, []);

  const handleTriggerScatterWave = useCallback(() => {
    setScatterPulseSeed((n) => n + 1);
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col"
      data-boot={bootComplete ? 'ready' : 'loading'}
    >
      {/* Buttery Smooth Wheel & Anchor Scrolling via Lenis */}
      <SmoothScrollProvider paused={selectedKey !== null} />

      {/* Initial Boot Loading Screen Matching ops.siamparvez.com */}
      <PortfolioLoader
        sceneReady={sceneReady}
        onComplete={handleBootComplete}
      />

      {/* Persistent Full-Viewport Three.js 3D Mechanical Keyboard Stage */}
      <KeyboardStage3D
        bootComplete={bootComplete}
        highlightedKeyId={hoveredKeyId}
        layerExplodeMode={layerExplodeMode}
        scatterPulseSeed={scatterPulseSeed}
        soundEnabled={soundEnabled}
        isModalOpen={selectedKey !== null}
        onActiveKeyChange={setActiveBoardKey}
        onInspectKey={handleSelectKey}
        onReady={handleSceneReady}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-xs focus:font-bold focus:uppercase"
        style={{
          backgroundColor: 'var(--ink)',
          color: 'var(--signal-hi)',
        }}
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <HeroSection
          bootComplete={bootComplete}
          activeBoardKey={activeBoardKey}
          onSelectKey={handleSelectKey}
        />
        <PrincipleBanner />
        <TrackRecordSection />
        <SkillsSection
          hoveredKeyId={hoveredKeyId}
          activeBoardKey={activeBoardKey}
          layerExplodeMode={layerExplodeMode}
          soundEnabled={soundEnabled}
          onHoverKeyId={setHoveredKeyId}
          onToggleLayerExplode={handleToggleLayerExplode}
          onTriggerScatterWave={handleTriggerScatterWave}
          onToggleSound={handleToggleSound}
          onSelectKey={handleSelectKey}
        />
        <FocusAreasSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <RecognitionSection />
      </main>

      <ContactFooter />

      <KeyStageModal
        selectedKey={selectedKey}
        onClose={handleCloseModal}
        onSelectKey={handleSelectKey}
      />

      <FloatingControls />
    </div>
  );
}
