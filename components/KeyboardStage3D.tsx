'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { KEYBOARD_KEYS, type SkillKeyItem } from '@/lib/portfolio-data';
import { findKeyByPhysicalCode } from '@/lib/portfolio-utils';
import {
  CHASSIS_WIDTH,
  computeKeyboardStagePose,
  evaluateKeyWaveScatter,
  stepSpring,
  type KeyboardStageId,
  type SlotRect,
} from '@/lib/keyboard-choreography';
import {
  createStudioRenderer,
  playMechanicalHoverSound,
  playMechanicalSwitchSound,
  scheduleAfterSoftwareDraw,
  unlockMechanicalAudio,
} from '@/lib/three/scene-utils';
import {
  buildMechanicalKeyboard3D,
  type MechanicalKeyboard3DRig,
} from '@/lib/three/keyboard-geometry';

export interface KeyboardStage3DProps {
  bootComplete: boolean;
  highlightedKeyId: string | null;
  layerExplodeMode: boolean;
  scatterPulseSeed: number;
  soundEnabled: boolean;
  isModalOpen: boolean;
  onActiveKeyChange: (key: SkillKeyItem | null) => void;
  onInspectKey: (key: SkillKeyItem) => void;
  onReady?: () => void;
}

// Pre-allocated scratch helpers outside the render loop (zero GC)
const _ndc = new THREE.Vector2();
const _raycaster = new THREE.Raycaster();
const _targetAccentColor = new THREE.Color('#ff4a1c');
const _hoverEmissive = new THREE.Color('#2c2c2c');
const _highlightEmissive = new THREE.Color('#6a220c');
const _zeroEmissive = new THREE.Color('#000000');

function readElementSlotRect(id: string): SlotRect | null {
  const el = document.getElementById(id);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) return null;
  return { left: r.left, top: r.top, width: r.width, height: r.height };
}

function readSignalHexFromCss(): string {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue('--signal')
    .trim();
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(raw) ? raw : '#ff4a1c';
}

export function KeyboardStage3D({
  bootComplete,
  highlightedKeyId,
  layerExplodeMode,
  scatterPulseSeed,
  soundEnabled,
  isModalOpen,
  onActiveKeyChange,
  onInspectKey,
  onReady,
}: KeyboardStage3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);

  // Store latest React props/callbacks in refs so WebGLRenderer mounts strictly ONCE
  const propsRef = useRef({
    bootComplete,
    highlightedKeyId,
    layerExplodeMode,
    soundEnabled,
    isModalOpen,
    onActiveKeyChange,
    onInspectKey,
    onReady,
  });

  useEffect(() => {
    propsRef.current = {
      bootComplete,
      highlightedKeyId,
      layerExplodeMode,
      soundEnabled,
      isModalOpen,
      onActiveKeyChange,
      onInspectKey,
      onReady,
    };
  }, [
    bootComplete,
    highlightedKeyId,
    layerExplodeMode,
    soundEnabled,
    isModalOpen,
    onActiveKeyChange,
    onInspectKey,
    onReady,
  ]);

  const scatterPulseRef = useRef<number>(0);
  useEffect(() => {
    if (scatterPulseSeed > 0) {
      scatterPulseRef.current = 1.0;
    }
  }, [scatterPulseSeed]);

  useEffect(() => {
    const container = mountRef.current;
    const host = hostRef.current;
    if (!container || !host) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const initialSignal = readSignalHexFromCss();
    _targetAccentColor.set(initialSignal);

    const { renderer, scene, isSoftwareGl, disposeEnvironment } =
      createStudioRenderer(container, { alpha: true });

    const camera = new THREE.PerspectiveCamera(
      32,
      Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight),
      0.5,
      120
    );
    camera.position.set(0, 0, 26);
    camera.lookAt(0, 0, 0);

    const rig: MechanicalKeyboard3DRig = buildMechanicalKeyboard3D(
      KEYBOARD_KEYS,
      renderer,
      initialSignal
    );
    scene.add(rig.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Signal readiness to the boot loader immediately after scene assembly
    propsRef.current.onReady?.();

    // Smoothly damped state variables
    const state = {
      x: 4.5,
      y: -3.2,
      scale: 0.55,
      rotX: 0.72,
      rotY: -0.06,
      rotZ: -0.14,
      scatter: 0.65,
      layerExplode: 0,
      chassisLift: 0.8,
      opacity: 0,
      pointerTiltX: 0,
      pointerTiltY: 0,
      targetPointerTiltX: 0,
      targetPointerTiltY: 0,
      hoveredIndex: -1,
      stage: 'hero' as KeyboardStageId,
      interactive: false,
      initializedPose: false,
    };

    const activeTimers = new Set<number>();
    let rafId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let lastRaycastTime = 0;
    let lastActiveKeyId: string | null = null;
    let hoverSoundCount = 0;
    const pendingPress = {
      idx: -1,
      x: 0,
      y: 0,
      time: 0,
    };

    const registerTimer = (id: number) => {
      activeTimers.add(id);
    };

    const getVisiblePlaneSize = () => {
      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const visH = 2 * Math.tan(vFovRad / 2) * camera.position.z;
      const visW = visH * camera.aspect;
      return { visW, visH };
    };

    const screenToWorld = (px: number, py: number, targetWidthPx: number) => {
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      const { visW, visH } = getVisiblePlaneSize();
      const worldX = ((px / vw) * 2 - 1) * (visW * 0.5);
      const worldY = (-(py / vh) * 2 + 1) * (visH * 0.5);
      const worldWidth = (targetWidthPx / vw) * visW;
      const worldScale = worldWidth / CHASSIS_WIDTH;
      return { worldX, worldY, worldScale };
    };

    const handleResize = () => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      state.initializedPose = false;
      if (state.opacity >= 0.01) {
        renderer.render(scene, camera);
      }
    };

    const isPointerBlockedByUi = (target: EventTarget | null): boolean => {
      if (!(target instanceof HTMLElement)) return false;
      return Boolean(
        target.closest(
          'button, a, input, select, textarea, [role="dialog"], [data-ui-overlay="true"]'
        )
      );
    };

    const raycastAtClientPoint = (clientX: number, clientY: number): number => {
      if (!state.interactive || propsRef.current.isModalOpen) return -1;
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      _ndc.set((clientX / vw) * 2 - 1, -(clientY / vh) * 2 + 1);
      _raycaster.setFromCamera(_ndc, camera);
      const hits = _raycaster.intersectObjects(rig.interactableMeshes, false);
      if (hits.length === 0) return -1;
      const idx = hits[0].object.userData.keyIndex;
      return typeof idx === 'number' ? idx : -1;
    };

    const setHoveredKeyIndex = (idx: number) => {
      if (state.hoveredIndex === idx) return;
      if (state.hoveredIndex >= 0) {
        rig.keys[state.hoveredIndex].isHovered = false;
      }
      state.hoveredIndex = idx;
      if (idx >= 0) {
        const node = rig.keys[idx];
        node.isHovered = true;
        if (!node.isPressed) {
          node.pressVelocity = -1.65;
        }
        document.body.style.cursor = 'pointer';
        const item = node.keyItem;
        host.dataset.hoveredKey = item.id;

        if (propsRef.current.soundEnabled) {
          playMechanicalHoverSound(idx, item.uWidth >= 1.5);
          hoverSoundCount += 1;
          host.dataset.hoverSoundCount = String(hoverSoundCount);
        }

        if (lastActiveKeyId !== item.id) {
          lastActiveKeyId = item.id;
          propsRef.current.onActiveKeyChange(item);
        }
      } else {
        document.body.style.cursor = '';
        delete host.dataset.hoveredKey;
      }
    };

    const triggerKeyPress = (idx: number, holdMs = 155) => {
      const node = rig.keys[idx];
      if (!node) return;
      node.isPressed = true;
      node.pressVelocity = -4.4;

      if (propsRef.current.soundEnabled) {
        playMechanicalSwitchSound(idx, node.keyItem.uWidth);
      }
      if (lastActiveKeyId !== node.keyItem.id) {
        lastActiveKeyId = node.keyItem.id;
        propsRef.current.onActiveKeyChange(node.keyItem);
      }

      const releaseId = window.setTimeout(() => {
        activeTimers.delete(releaseId);
        node.isPressed = false;
      }, holdMs);
      registerTimer(releaseId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      state.targetPointerTiltY = ((e.clientX / vw) * 2 - 1) * 0.085;
      state.targetPointerTiltX = ((e.clientY / vh) * 2 - 1) * 0.055;

      if (!state.interactive || propsRef.current.isModalOpen) {
        if (state.hoveredIndex !== -1) setHoveredKeyIndex(-1);
        return;
      }

      const now = performance.now();
      if (now - lastRaycastTime < 22) return;
      lastRaycastTime = now;

      if (isPointerBlockedByUi(e.target)) {
        setHoveredKeyIndex(-1);
        return;
      }
      const hitIdx = raycastAtClientPoint(e.clientX, e.clientY);
      setHoveredKeyIndex(hitIdx);
    };

    const onPointerDown = (e: PointerEvent) => {
      unlockMechanicalAudio();
      if (e.button !== 0) return;
      if (!state.interactive || propsRef.current.isModalOpen) return;
      if (isPointerBlockedByUi(e.target)) return;

      const hitIdx = raycastAtClientPoint(e.clientX, e.clientY);
      if (hitIdx < 0) {
        pendingPress.idx = -1;
        return;
      }

      triggerKeyPress(hitIdx, 165);
      pendingPress.idx = hitIdx;
      pendingPress.x = e.clientX;
      pendingPress.y = e.clientY;
      pendingPress.time = performance.now();
    };

    const onPointerUp = (e: PointerEvent) => {
      const hitIdx = pendingPress.idx;
      if (hitIdx < 0) return;
      const dx = e.clientX - pendingPress.x;
      const dy = e.clientY - pendingPress.y;
      const elapsedMs = performance.now() - pendingPress.time;
      pendingPress.idx = -1;

      if (!state.interactive || propsRef.current.isModalOpen) return;
      if (isPointerBlockedByUi(e.target)) return;

      // Single-click / single-tap opens the full 3D KeyStage inspection window immediately
      if (Math.hypot(dx, dy) <= 12 && elapsedMs <= 650) {
        const node = rig.keys[hitIdx];
        if (node) {
          propsRef.current.onInspectKey(node.keyItem);
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      unlockMechanicalAudio();
      if (propsRef.current.isModalOpen) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const matched = findKeyByPhysicalCode(KEYBOARD_KEYS, e.code);
      if (!matched) return;
      const idx = rig.keys.findIndex((k) => k.keyItem.id === matched.id);
      if (idx < 0) return;
      const node = rig.keys[idx];
      if (!node.isPressed) {
        node.isPressed = true;
        node.pressVelocity = -4.6;
        if (propsRef.current.soundEnabled) {
          playMechanicalSwitchSound(idx, node.keyItem.uWidth);
        }
        if (lastActiveKeyId !== matched.id) {
          lastActiveKeyId = matched.id;
          propsRef.current.onActiveKeyChange(matched);
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const matched = findKeyByPhysicalCode(KEYBOARD_KEYS, e.code);
      if (!matched) return;
      const idx = rig.keys.findIndex((k) => k.keyItem.id === matched.id);
      if (idx >= 0) {
        rig.keys[idx].isPressed = false;
      }
    };

    // Watch live theme accent changes (--signal) from FloatingControls
    const themeObserver = new MutationObserver(() => {
      _targetAccentColor.set(readSignalHexFromCss());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['style'],
    });

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = now * 0.001;

      const {
        bootComplete: isBootDone,
        highlightedKeyId: highlightId,
        layerExplodeMode: explodeOn,
      } = propsRef.current;

      // Decay any one-shot manual scatter pulse smoothly
      if (scatterPulseRef.current > 0.002) {
        scatterPulseRef.current = THREE.MathUtils.damp(
          scatterPulseRef.current,
          0,
          2.1,
          dt
        );
      } else {
        scatterPulseRef.current = 0;
      }

      const heroRect = readElementSlotRect('kbd-slot-hero');
      const skillsRect = readElementSlotRect('kbd-slot-skills');
      const footerRect = readElementSlotRect('kbd-slot-footer');

      const pose = computeKeyboardStagePose({
        heroRect,
        skillsRect,
        footerRect,
        viewport: { width: window.innerWidth, height: window.innerHeight },
        manualLayerExplode: explodeOn ? 1 : 0,
        manualScatter: scatterPulseRef.current,
        bootComplete: isBootDone,
      });

      const { worldX, worldY, worldScale } = screenToWorld(
        pose.centerX,
        pose.centerY,
        pose.targetWidthPx
      );

      // Snap initial position cleanly on very first frame so it never flies in from off-center
      if (!state.initializedPose) {
        state.x = worldX;
        state.y = worldY;
        state.scale = worldScale;
        state.rotX = pose.rotX;
        state.rotY = pose.rotY;
        state.rotZ = pose.rotZ;
        state.scatter = prefersReducedMotion ? 0 : pose.scatter;
        state.layerExplode = pose.layerExplode;
        state.chassisLift = pose.chassisLift;
        state.opacity = pose.opacity;
        state.initializedPose = true;
      }

      const dampRate = prefersReducedMotion ? 24 : 7.5;
      state.x = THREE.MathUtils.damp(state.x, worldX, dampRate, dt);
      state.y = THREE.MathUtils.damp(state.y, worldY, dampRate, dt);
      state.scale = THREE.MathUtils.damp(state.scale, worldScale, dampRate, dt);
      state.rotX = THREE.MathUtils.damp(state.rotX, pose.rotX, 6.5, dt);
      state.rotY = THREE.MathUtils.damp(state.rotY, pose.rotY, 6.5, dt);
      state.rotZ = THREE.MathUtils.damp(state.rotZ, pose.rotZ, 6.5, dt);

      const targetScatter = prefersReducedMotion ? 0 : pose.scatter;
      state.scatter = THREE.MathUtils.damp(state.scatter, targetScatter, 5.2, dt);
      state.layerExplode = THREE.MathUtils.damp(
        state.layerExplode,
        pose.layerExplode,
        6.0,
        dt
      );
      state.chassisLift = THREE.MathUtils.damp(
        state.chassisLift,
        pose.chassisLift,
        6.0,
        dt
      );
      state.opacity = THREE.MathUtils.damp(state.opacity, pose.opacity, 10, dt);
      state.pointerTiltX = THREE.MathUtils.damp(
        state.pointerTiltX,
        prefersReducedMotion ? 0 : state.targetPointerTiltX,
        5,
        dt
      );
      state.pointerTiltY = THREE.MathUtils.damp(
        state.pointerTiltY,
        prefersReducedMotion ? 0 : state.targetPointerTiltY,
        5,
        dt
      );
      state.stage = pose.stage;
      state.interactive = pose.interactive && state.opacity > 0.6;

      // Sync dataset attributes for deterministic Playwright verification
      host.dataset.stage = state.stage;
      host.dataset.scatter = state.scatter.toFixed(2);
      host.dataset.exploded = state.layerExplode > 0.25 ? 'true' : 'false';
      host.style.opacity = state.opacity < 0.01 ? '0' : state.opacity.toFixed(3);

      // Sync theme --signal accent smoothly onto 3D orange baseplate
      rig.accentBaseMaterial.color.lerp(_targetAccentColor, 1 - Math.exp(-8 * dt));

      // Apply subtle living float when docked
      const idleFloat =
        prefersReducedMotion || state.opacity < 0.05
          ? 0
          : Math.sin(elapsed * 1.65) * 0.09;

      rig.root.position.set(state.x, state.y + idleFloat, state.chassisLift);
      rig.root.rotation.set(
        state.rotX + state.pointerTiltX,
        state.rotY + state.pointerTiltY,
        state.rotZ
      );
      rig.root.scale.setScalar(Math.max(0.15, state.scale));

      // Apply 4-Layer Mechanical Exploded-View Separation along local Y
      const exp = state.layerExplode;
      rig.layerBottomAccent.position.y = -exp * 1.15;
      rig.layerChassisFrame.position.y = -exp * 0.28;
      rig.layerSwitchPlate.position.y = exp * 0.56;
      rig.layerKeycaps.position.y = exp * 1.48;

      // Update all 60 sculpted keycaps: wave scatter + spring press + hover/highlight emissive
      for (let i = 0; i < rig.keys.length; i++) {
        const node = rig.keys[i];
        const isHighlighted = highlightId === node.keyItem.id;
        node.isHighlighted = isHighlighted;

        const targetDepth = node.isPressed
          ? -0.22
          : node.isHovered || isHighlighted
            ? 0.08
            : 0;

        const springNext = stepSpring(
          node.pressDepth,
          node.pressVelocity,
          targetDepth,
          360,
          17,
          dt
        );
        node.pressDepth = springNext.value;
        node.pressVelocity = springNext.velocity;

        const keyWave = evaluateKeyWaveScatter(
          state.scatter,
          node.scatter.waveDelay
        );

        node.mesh.position.set(
          node.restPos.x + node.scatter.offsetX * keyWave,
          node.restPos.y + node.pressDepth + node.scatter.offsetY * keyWave,
          node.restPos.z + node.scatter.offsetZ * keyWave
        );

        node.mesh.rotation.set(
          node.rowTilt + node.scatter.rotX * keyWave,
          node.scatter.rotY * keyWave,
          node.scatter.rotZ * keyWave
        );

        // Crisp subtle emissive accent on hover or skill-pill highlight
        const targetEmissive = isHighlighted
          ? _highlightEmissive
          : node.isHovered
            ? _hoverEmissive
            : _zeroEmissive;
        node.topMaterial.emissive.lerp(targetEmissive, 1 - Math.exp(-14 * dt));
      }

      // Skip expensive GPU draw calls when keyboard is completely hidden in middle sections
      if (state.opacity >= 0.01) {
        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        if (state.opacity >= 0.01) {
          scheduleAfterSoftwareDraw(renderer, tick, registerTimer);
        } else {
          const idleId = window.setTimeout(tick, 110);
          registerTimer(idleId);
        }
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Kick off loop
    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      activeTimers.forEach((id) => window.clearTimeout(id));
      activeTimers.clear();
      themeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      document.body.style.cursor = '';
      rig.dispose();
      disposeEnvironment();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      data-testid="keyboard-stage-3d"
      data-stage="hero"
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none select-none transition-opacity duration-150"
    >
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
}
