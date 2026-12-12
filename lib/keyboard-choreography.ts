export type KeyboardStageId =
  | 'hero'
  | 'transition-skills'
  | 'skills'
  | 'hidden'
  | 'footer';

export interface SlotRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface ViewportMetrics {
  width: number;
  height: number;
}

export interface KeyboardStageInput {
  heroRect: SlotRect | null;
  skillsRect: SlotRect | null;
  footerRect: SlotRect | null;
  viewport: ViewportMetrics;
  manualLayerExplode?: number;
  manualScatter?: number;
  bootComplete?: boolean;
}

export interface KeyboardStagePose {
  stage: KeyboardStageId;
  centerX: number;
  centerY: number;
  targetWidthPx: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scatter: number;
  layerExplode: number;
  chassisLift: number;
  opacity: number;
  interactive: boolean;
}

export interface KeyScatterProfile {
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  waveDelay: number;
}

export interface KeyLayoutPosition {
  x: number;
  z: number;
  rowTilt: number;
}

// Authentic 75% ANSI Compact Mechanical Keyboard Dimensions (16.0u wide × 6 rows)
export const KEYBOARD_COLS = 16;
export const KEYBOARD_ROWS = 6;
export const KEY_PITCH = 1.04;
export const CHASSIS_WIDTH = KEYBOARD_COLS * KEY_PITCH + 0.92; // 17.56
export const CHASSIS_DEPTH = KEYBOARD_ROWS * KEY_PITCH + 0.96; // 7.20

export function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge0 === edge1) return x < edge0 ? 0 : 1;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Computes the local 3D rest position (X, Z) and subtle ergonomic row sculpt tilt
 * for a variable-width keycap (1u..6.25u) on the 16.0u × 6-row 75% mechanical board.
 */
export function getKeyRestPosition(
  row: number,
  colOffset: number,
  uWidth = 1
): KeyLayoutPosition {
  const halfCols = KEYBOARD_COLS / 2; // 8.0u
  const halfRows = (KEYBOARD_ROWS - 1) / 2; // 2.5
  const centerU = colOffset + uWidth * 0.5;
  const x = (centerU - halfCols) * KEY_PITCH;
  const z = (row - halfRows) * KEY_PITCH;
  // Subtle ergonomic cherry/OEM-inspired row sculpt angle
  const rowTilt = (row - halfRows) * 0.024;
  return { x, z, rowTilt };
}

/**
 * Deterministic hash-based 3D scatter profile for each of the 84 keycaps.
 * Guarantees smooth, repeatable exploded-keycap clouds without Math.random() flicker.
 */
export function computeKeyScatterProfile(
  index: number,
  row: number,
  colOffset: number,
  uWidth = 1
): KeyScatterProfile {
  const centerCol = colOffset + uWidth * 0.5;
  const seed = (index + 1) * 12.9898 + row * 78.233 + centerCol * 37.719;
  const hash = (n: number) => {
    const s = Math.sin(seed + n * 43.17) * 43758.5453;
    return s - Math.floor(s);
  };

  const normX = (centerCol - KEYBOARD_COLS * 0.5) / (KEYBOARD_COLS * 0.5);
  const normZ = (row - (KEYBOARD_ROWS - 1) / 2) / ((KEYBOARD_ROWS - 1) / 2);

  // Stabilized wider keys (Spacebar, Enter, Shift) tumble slightly more gracefully
  const stabilityFactor = uWidth > 2 ? 0.55 : uWidth > 1.25 ? 0.78 : 1;

  const radialBoost = 1.8 + hash(1) * 2.6;
  const offsetX = (normX * 4.8 + (hash(2) - 0.5) * 4.0) * stabilityFactor;
  const offsetY = 2.8 + hash(3) * 5.6 + radialBoost * 0.45;
  const offsetZ = (normZ * 3.4 + (hash(4) - 0.5) * 3.2) * stabilityFactor;

  const rotX = (hash(5) - 0.5) * Math.PI * 1.75 * stabilityFactor;
  const rotY = (hash(6) - 0.5) * Math.PI * 1.9 * stabilityFactor;
  const rotZ = (hash(7) - 0.5) * Math.PI * 1.55 * stabilityFactor;

  // Staggered diagonal wave from top-left (ESC) to bottom-right (→)
  const diagonal =
    (centerCol / KEYBOARD_COLS + row / (KEYBOARD_ROWS - 1)) * 0.5;
  const waveDelay = clamp01(diagonal * 0.38 + hash(8) * 0.14);

  return {
    offsetX,
    offsetY,
    offsetZ,
    rotX,
    rotY,
    rotZ,
    waveDelay,
  };
}

/**
 * Evaluates a single keycap's individual scatter amount (0 = docked in socket, 1 = fully exploded)
 * given the board's global scatter progress and the keycap's staggered wave delay.
 */
export function evaluateKeyWaveScatter(
  globalScatter: number,
  waveDelay: number
): number {
  if (globalScatter <= 0.001) return 0;
  if (globalScatter >= 0.999) return 1;
  const span = 1 - waveDelay;
  const local = clamp01(
    (globalScatter - waveDelay * 0.55) / Math.max(0.25, span)
  );
  return local * local * (3 - 2 * local);
}

/**
 * Second-order spring kinematics step for tactile 3D keycap depression and release.
 */
export function stepSpring(
  current: number,
  velocity: number,
  target: number,
  stiffness: number,
  damping: number,
  dt: number
): { value: number; velocity: number } {
  const safeDt = Math.min(Math.max(dt, 0.001), 0.05);
  const force = (target - current) * stiffness;
  const nextVel = (velocity + force * safeDt) * Math.exp(-damping * safeDt);
  const nextVal = current + nextVel * safeDt;
  return { value: nextVal, velocity: nextVel };
}

/**
 * Computes the 3D 75% mechanical keyboard's full-viewport scroll choreography pose
 * across Hero -> Exploded Transition -> Skills Dock -> Hidden Middle -> Footer Wave Dock.
 */
export function computeKeyboardStagePose(
  input: KeyboardStageInput
): KeyboardStagePose {
  const {
    heroRect,
    skillsRect,
    footerRect,
    viewport,
    manualLayerExplode = 0,
    manualScatter = 0,
    bootComplete = true,
  } = input;

  const vw = Math.max(320, viewport.width);
  const vh = Math.max(400, viewport.height);
  const isCompact = vw < 768;

  const rectCenter = (rect: SlotRect, maxW: number) => ({
    x: rect.left + rect.width * 0.5,
    y: rect.top + rect.height * 0.5,
    w: Math.max(240, Math.min(rect.width * 0.91, isCompact ? vw * 0.9 : maxW)),
  });

  // Wide, commanding desktop sizing framed cleanly inside each dock slot
  const heroCenter = heroRect
    ? rectCenter(heroRect, 580)
    : { x: vw * 0.66, y: vh * 0.78, w: Math.min(520, vw * 0.88) };
  const skillsCenter = skillsRect
    ? rectCenter(skillsRect, 680)
    : { x: vw * 0.72, y: vh * 0.55, w: Math.min(660, vw * 0.9) };
  const footerCenter = footerRect
    ? rectCenter(footerRect, 680)
    : { x: vw * 0.72, y: vh * 0.52, w: Math.min(660, vw * 0.9) };

  const heroVisible =
    heroRect !== null &&
    heroRect.top < vh * 1.15 &&
    heroRect.top + heroRect.height > -vh * 0.15;

  // Footer takes priority once the footer slot enters the viewport
  if (
    footerRect &&
    footerRect.top < vh * 1.05 &&
    footerRect.top + footerRect.height > -vh * 0.25
  ) {
    const entryProgress = smoothstep(vh * 1.02, vh * 0.42, footerRect.top);
    const footerWaveScatter = (1 - entryProgress) * 0.92;
    const clampedY = Math.max(vh * 0.22, Math.min(vh * 0.82, footerCenter.y));

    return {
      stage: 'footer',
      centerX: footerCenter.x,
      centerY: clampedY,
      targetWidthPx: footerCenter.w,
      rotX: lerp(0.92, 0.62, entryProgress),
      rotY: lerp(-0.28, -0.07, entryProgress),
      rotZ: lerp(-0.16, -0.09, entryProgress),
      scatter: clamp01(Math.max(footerWaveScatter, manualScatter)),
      layerExplode: clamp01((1 - entryProgress) * 0.45),
      chassisLift: (1 - entryProgress) * -0.4,
      opacity: smoothstep(vh * 1.05, vh * 0.85, footerRect.top),
      interactive: entryProgress > 0.45,
    };
  }

  // Skills section & Hero->Skills exploded transition choreography
  if (skillsRect && heroRect) {
    const heroBottom = heroRect.top + heroRect.height;
    const skillsTop = skillsRect.top;
    const skillsBottom = skillsRect.top + skillsRect.height;

    // 1. Inside Hero (angled generously toward viewer so icons & spacebar read crisply)
    if (heroVisible && skillsTop > vh * 0.95) {
      const heroScrollOut = smoothstep(vh * 0.4, -vh * 0.1, heroRect.top);
      const bootOffset = bootComplete ? 0 : 1;
      return {
        stage: 'hero',
        centerX: heroCenter.x,
        centerY: heroCenter.y - bootOffset * 36,
        targetWidthPx: heroCenter.w,
        rotX: lerp(0.68, 0.64, heroScrollOut) + bootOffset * 0.22,
        rotY: lerp(-0.06, 0.04, heroScrollOut),
        rotZ: lerp(-0.16, -0.1, heroScrollOut),
        scatter: clamp01(Math.max(heroScrollOut * 0.35, bootOffset * 0.65)),
        layerExplode: clamp01(heroScrollOut * 0.2),
        chassisLift: bootOffset * 1.1,
        opacity: 1,
        interactive: bootComplete && heroScrollOut < 0.4,
      };
    }

    // 2. Active Transition Zone between Hero bottom and Skills slot entering viewport
    if (heroBottom <= vh * 0.95 && skillsTop > vh * 0.82) {
      const progressFromStart = Math.max(0, vh * 0.95 - heroBottom);
      const distanceToEnd = Math.max(0, skillsTop - vh * 0.82);
      const rawT = clamp01(
        progressFromStart / Math.max(1, progressFromStart + distanceToEnd)
      );
      const t = smoothstep(0, 1, rawT);

      const bellScatter = Math.sin(t * Math.PI);
      const scatter = clamp01(Math.pow(bellScatter, 0.85) * 0.96);

      const x = lerp(heroCenter.x, skillsCenter.x, t);
      const targetY = Math.min(vh * 0.78, Math.max(vh * 0.42, skillsCenter.y));
      const y = lerp(Math.max(vh * 0.34, heroCenter.y), targetY, t);

      return {
        stage: 'transition-skills',
        centerX: x,
        centerY: y,
        targetWidthPx: lerp(heroCenter.w, skillsCenter.w, t),
        rotX: lerp(0.68, 0.56, t) + bellScatter * 0.22,
        rotY: lerp(0.04, -0.05, t) + bellScatter * 0.24,
        rotZ: lerp(-0.13, -0.04, t) - bellScatter * 0.14,
        scatter,
        layerExplode: clamp01(bellScatter * 0.55),
        chassisLift: bellScatter * 0.45,
        opacity: 1,
        interactive: false,
      };
    }

    // 3. Docked inside [02] Skills ('06 The whole board') — snaps cleanly into socket as soon as visible
    if (skillsBottom > -vh * 0.08 && skillsTop <= vh * 0.82) {
      const exitProgress = smoothstep(vh * 0.32, -vh * 0.06, skillsBottom);
      const settleProgress = smoothstep(vh * 0.82, vh * 0.62, skillsTop);
      const entryScatter = (1 - settleProgress) * 0.38;
      const explodeScaleFactor = 1 - manualLayerExplode * 0.16;
      const explodeYOffset = manualLayerExplode * 22;

      return {
        stage: exitProgress > 0.85 ? 'hidden' : 'skills',
        centerX: skillsCenter.x + exitProgress * 56,
        centerY: skillsCenter.y + explodeYOffset - exitProgress * 85,
        targetWidthPx:
          skillsCenter.w * explodeScaleFactor * (1 - exitProgress * 0.12),
        rotX: lerp(0.56, 0.86, exitProgress) + manualLayerExplode * 0.22,
        rotY: lerp(-0.05, 0.14, exitProgress) - manualLayerExplode * 0.14,
        rotZ: lerp(-0.04, 0.1, exitProgress),
        scatter: clamp01(
          Math.max(entryScatter, manualScatter, exitProgress * 0.4)
        ),
        layerExplode: clamp01(manualLayerExplode),
        chassisLift: manualLayerExplode * -0.15,
        opacity: 1 - smoothstep(0.5, 0.95, exitProgress),
        interactive: exitProgress < 0.25,
      };
    }
  }

  // Fallback when in middle sections ([03] Focus -> [07] Recognition)
  return {
    stage: 'hidden',
    centerX: vw * 0.72,
    centerY: -vh * 0.3,
    targetWidthPx: skillsCenter.w,
    rotX: 0.82,
    rotY: 0.14,
    rotZ: 0.08,
    scatter: 0.6,
    layerExplode: 0,
    chassisLift: 0,
    opacity: 0,
    interactive: false,
  };
}
