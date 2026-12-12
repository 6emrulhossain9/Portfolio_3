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

function buildPreviewKeycapGeometry(key: SkillKeyItem): {
  geometry: THREE.BufferGeometry;
  camY: number;
  camZ: number;
} {
  const isSpacebar = key.uWidth >= 4.0;
  if (isSpacebar) {
    return {
      geometry: createSculptedKeycapGeometry(2.95, 0.94, 0.56, true),
      camY: 2.35,
      camZ: 4.35,
    };
  }
  if (key.uWidth >= 1.25) {
    const scaledW = Math.min(2.2, 1.38 * Math.min(key.uWidth, 1.65));
    return {
      geometry: createSculptedKeycapGeometry(scaledW, 1.34, 0.68, false),
      camY: 2.05,
      camZ: 3.65,
    };
  }
  return {
    geometry: createSculptedKeycapGeometry(1.42, 1.42, 0.72, false),
    camY: 1.9,
    camZ: 3.2,
  };
}

/**
 * Interactive single-key 3D glossy PBR showcase rendered inside KeyStageModal:
 * Displays a square glossy clearcoat keycap (or proportional wide modifier / Spacebar)
 * floating above a brushed switch stem with gentle rotation.
 */
export function Keycap3DPreview({ skillKey }: Keycap3DPreviewProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const keyRef = useRef<SkillKeyItem>(skillKey);
  const updateKeyRef = useRef<((next: SkillKeyItem) => void) | null>(null);

  useEffect(() => {
    keyRef.current = skillKey;
    updateKeyRef.current?.(skillKey);
  }, [skillKey]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { renderer, scene, isSoftwareGl, disposeEnvironment } =
      createStudioRenderer(container, { alpha: true });

    const initKey = keyRef.current;
    const initSpec = buildPreviewKeycapGeometry(initKey);

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    camera.position.set(0, initSpec.camY, initSpec.camZ);
    camera.lookAt(0, 0.32, 0);

    const group = new THREE.Group();
    scene.add(group);

    // Switch base housing + signal stem beneath the keycap
    const housingGeo = new THREE.BoxGeometry(0.86, 0.28, 0.86);
    const housingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#232321'),
      roughness: 0.4,
      metalness: 0.5,
    });
    const housingMesh = new THREE.Mesh(housingGeo, housingMat);
    housingMesh.position.y = -0.14;

    const stemGeo = new THREE.CylinderGeometry(0.15, 0.17, 0.36, 12);
    const stemMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ff4a1c'),
      roughness: 0.28,
      metalness: 0.18,
    });
    const stemMesh = new THREE.Mesh(stemGeo, stemMat);
    stemMesh.position.y = 0.14;

    // Glossy sculpted keycap matching the main 75% mechanical board
    let currentGeo = initSpec.geometry;
    const initPalette = KEYCAP_PALETTES[initKey.tone];
    let currentTexture = createKeycapTopTexture(
      initKey,
      renderer.capabilities.getMaxAnisotropy()
    );

    const sideMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(initPalette.body),
      roughness: 0.22,
      metalness: 0.05,
      clearcoat: 0.95,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
      envMapIntensity: 1.35,
    });
    const topMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xffffff),
      map: currentTexture,
      roughness: 0.18,
      metalness: 0.04,
      clearcoat: 0.96,
      clearcoatRoughness: 0.09,
      reflectivity: 0.95,
      envMapIntensity: 1.4,
    });

    const capMesh = new THREE.Mesh(currentGeo, [
      sideMat,
      sideMat,
      topMat,
      sideMat,
      sideMat,
      sideMat,
    ]);
    capMesh.position.y = 0.26;
    group.add(housingMesh, stemMesh, capMesh);

    updateKeyRef.current = (nextKey: SkillKeyItem) => {
      const nextPalette = KEYCAP_PALETTES[nextKey.tone];
      const nextTex = createKeycapTopTexture(
        nextKey,
        renderer.capabilities.getMaxAnisotropy()
      );
      const nextSpec = buildPreviewKeycapGeometry(nextKey);

      capMesh.geometry = nextSpec.geometry;
      currentGeo.dispose();
      currentGeo = nextSpec.geometry;

      camera.position.set(0, nextSpec.camY, nextSpec.camZ);
      camera.lookAt(0, 0.32, 0);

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
    let angleY = -0.35;

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      angleY += dt * 0.72;
      group.rotation.y = angleY;
      group.position.y = Math.sin(now * 0.0024) * 0.055;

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
      updateKeyRef.current = null;
      window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
      housingGeo.dispose();
      housingMat.dispose();
      stemGeo.dispose();
      stemMat.dispose();
      currentGeo.dispose();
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
      aria-label={`3D glossy keycap for ${skillKey.name}`}
      className="h-36 w-36 border-2 overflow-hidden"
      style={{
        borderColor: 'var(--border-dark)',
        backgroundColor: 'rgba(245, 245, 240, 0.04)',
      }}
    />
  );
}
