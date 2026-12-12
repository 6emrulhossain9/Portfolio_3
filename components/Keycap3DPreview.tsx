'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { SkillKeyItem } from '@/lib/portfolio-data';
import {
  createStudioRenderer,
  scheduleAfterSoftwareDraw,
} from '@/lib/three/scene-utils';
import {
  createKeycapTopTexture,
  createSculptedKeycapGeometry,
  KEYCAP_PALETTES,
} from '@/lib/three/keyboard-geometry';

interface Keycap3DPreviewProps {
  skillKey: SkillKeyItem;
}

/**
 * Interactive single-key 3D PBR showcase rendered inside KeyStageModal:
 * Displays a sculpted keycap floating above a brushed switch stem with gentle rotation & pointer tilt.
 */
export function Keycap3DPreview({ skillKey }: Keycap3DPreviewProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const keyRef = useRef<SkillKeyItem>(skillKey);
  const updateTextureRef = useRef<((next: SkillKeyItem) => void) | null>(null);

  useEffect(() => {
    keyRef.current = skillKey;
    updateTextureRef.current?.(skillKey);
  }, [skillKey]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { renderer, scene, isSoftwareGl, disposeEnvironment } =
      createStudioRenderer(container, { alpha: true });

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    camera.position.set(0, 1.85, 3.15);
    camera.lookAt(0, 0.35, 0);

    const group = new THREE.Group();
    scene.add(group);

    // Switch base housing + signal stem beneath the keycap
    const housingGeo = new THREE.BoxGeometry(0.85, 0.28, 0.85);
    const housingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#232321'),
      roughness: 0.45,
      metalness: 0.45,
    });
    const housingMesh = new THREE.Mesh(housingGeo, housingMat);
    housingMesh.position.y = -0.14;

    const stemGeo = new THREE.CylinderGeometry(0.15, 0.17, 0.36, 12);
    const stemMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ff4a1c'),
      roughness: 0.32,
      metalness: 0.15,
    });
    const stemMesh = new THREE.Mesh(stemGeo, stemMat);
    stemMesh.position.y = 0.14;

    // Sculpted hero keycap
    const capGeo = createSculptedKeycapGeometry(1.45, 1.18, 0.78);
    const initKey = keyRef.current;
    const initPalette = KEYCAP_PALETTES[initKey.tone];
    let currentTexture = createKeycapTopTexture(
      initKey,
      renderer.capabilities.getMaxAnisotropy()
    );

    const sideMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initPalette.body),
      roughness: 0.42,
      metalness: 0.08,
    });
    const topMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xffffff),
      map: currentTexture,
      roughness: 0.34,
      metalness: 0.06,
    });

    const capMesh = new THREE.Mesh(capGeo, [
      sideMat,
      sideMat,
      topMat,
      sideMat,
      sideMat,
      sideMat,
    ]);
    capMesh.position.y = 0.26;
    group.add(housingMesh, stemMesh, capMesh);

    updateTextureRef.current = (nextKey: SkillKeyItem) => {
      const nextPalette = KEYCAP_PALETTES[nextKey.tone];
      const nextTex = createKeycapTopTexture(
        nextKey,
        renderer.capabilities.getMaxAnisotropy()
      );
      topMat.map = nextTex;
      topMat.needsUpdate = true;
      sideMat.color.set(nextPalette.body);
      currentTexture.dispose();
      currentTexture = nextTex;
    };

    const timers = new Set<number>();
    let rafId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let angleY = -0.45;

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      angleY += dt * 0.75;
      group.rotation.y = angleY;
      group.position.y = Math.sin(now * 0.0024) * 0.06;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleAfterSoftwareDraw(renderer, tick, (id) => timers.add(id));
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      updateTextureRef.current = null;
      window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
      housingGeo.dispose();
      housingMat.dispose();
      stemGeo.dispose();
      stemMat.dispose();
      capGeo.dispose();
      sideMat.dispose();
      topMat.dispose();
      currentTexture.dispose();
      disposeEnvironment();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label={`3D sculpted keycap for ${skillKey.name}`}
      className="h-36 w-36 border-2 overflow-hidden"
      style={{
        borderColor: 'var(--border-dark)',
        backgroundColor: 'rgba(245, 245, 240, 0.04)',
      }}
    />
  );
}
