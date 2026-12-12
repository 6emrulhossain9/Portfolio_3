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

export const KEYBOARD_COLS = 12;
export const KEYBOARD_ROWS = 5;
export const KEY_PITCH = 1.04;
export const CHASSIS_WIDTH = 13.4;
export const CHASSIS_DEPTH = 6.15;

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
 * for a keycap at (row, col) on the 5x12 ortholinear 60-key board.
 */
export function getKeyRestPosition(row: number, col: number): KeyLayoutPosition {
  const halfCols = (KEYBOARD_COLS - 1) / 2;
  const halfRows = (KEYBOARD_ROWS - 1) / 2;
  const x = (col - halfCols) * KEY_PITCH;
  const z = (row - halfRows) * KEY_PITCH;
  const rowTilt = (row - halfRows) * 0.032;
  return { x, z, rowTilt };
}

/**
 * Deterministic hash-based 3D scatter profile for each of the 60 keycaps.
 * Guarantees smooth, repeatable exploded-keycap clouds without Math.random() flicker.
 */
export function computeKeyScatterProfile(
  index: number,
  row: number,
  col: number
): KeyScatterProfile {
  const seed = (index + 1) * 12.9898 + row * 78.233 + col * 37.719;
  const hash = (n: number) => {
    const s = Math.sin(seed + n * 43.17) * 43758.5453;
    return s - Math.floor(s);
  };

  const normX = (col - (KEYBOARD_COLS - 1) / 2) / ((KEYBOARD_COLS - 1) / 2);
  const normZ = (row - (KEYBOARD_ROWS - 1) / 2) / ((KEYBOARD_ROWS - 1) / 2);

  const radialBoost = 1.6 + hash(1) * 2.4;
  const offsetX = normX * 4.2 + (hash(2) - 0.5) * 3.8;
  const offsetY = 2.6 + hash(3) * 5.2 + radialBoost * 0.45;
  const offsetZ = normZ * 3.1 + (hash(4) - 0.5) * 3.2;

  const rotX = (hash(5) - 0.5) * Math.PI * 1.9;
  const rotY = (hash(6) - 0.5) * Math.PI * 2.1;
  const rotZ = (hash(7) - 0.5) * Math.PI * 1.7;

  // Staggered wave from top-left to bottom-right with slight jitter
  const diagonal = (col / (KEYBOARD_COLS - 1) + row / (KEYBOARD_ROWS - 1)) * 0.5;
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
  const local = clamp01((globalScatter - waveDelay * 0.55) / Math.max(0.25, span));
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
 * Computes the 3D mechanical keyboard's full-viewport scroll choreography pose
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

  const rectCenter = (rect: SlotRect) => ({
    x: rect.left + rect.width * 0.5,
    y: rect.top + rect.height * 0.5,
    w: Math.max(220, Math.min(rect.width * 0.96, isCompact ? vw * 0.9 : 600)),
  });

  // Hero pose defaults
  const heroCenter = heroRect
    ? rectCenter(heroRect)
    : { x: vw * 0.65, y: vh * 0.78, w: Math.min(430, vw * 0.86) };
  const skillsCenter = skillsRect
    ? rectCenter(skillsRect)
    : { x: vw * 0.72, y: vh * 0.56, w: Math.min(540, vw * 0.88) };
  const footerCenter = footerRect
    ? rectCenter(footerRect)
    : { x: vw * 0.72, y: vh * 0.52, w: Math.min(540, vw * 0.88) };

  const heroVisible =
    heroRect !== null && heroRect.top < vh * 0.96 && heroRect.top + heroRect.height > -vh * 0.15;

  // Footer takes priority once the footer slot enters the viewport
  if (footerRect && footerRect.top < vh * 1.05 && footerRect.top + footerRect.height > -vh * 0.25) {
    // 0 when footer slot just touches bottom of viewport -> 1 when comfortably in view
    const entryProgress = smoothstep(vh * 1.02, vh * 0.42, footerRect.top);
    // Keycaps rain and snap into their sockets as the footer scrolls into view
    const footerWaveScatter = (1 - entryProgress) * 0.92;
    const clampedY = Math.max(vh * 0.22, Math.min(vh * 0.82, footerCenter.y));

    return {
      stage: 'footer',
      centerX: footerCenter.x,
      centerY: clampedY,
      targetWidthPx: footerCenter.w,
      rotX: lerp(0.95, 0.72, entryProgress),
      rotY: lerp(-0.32, -0.1, entryProgress),
      rotZ: lerp(-0.18, -0.1, entryProgress),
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

    // 1. Inside Hero (before scrolling past hero)
    if (heroVisible && skillsTop > vh * 0.95) {
      const heroScrollOut = smoothstep(vh * 0.4, -vh * 0.1, heroRect.top);
      const bootOffset = bootComplete ? 0 : 1;
      return {
        stage: 'hero',
        centerX: heroCenter.x,
        centerY: heroCenter.y - bootOffset * 40,
        targetWidthPx: heroCenter.w,
        rotX: lerp(0.84, 0.76, heroScrollOut) + bootOffset * 0.25,
        rotY: lerp(-0.08, 0.04, heroScrollOut),
        rotZ: lerp(-0.24, -0.14, heroScrollOut),
        scatter: clamp01(Math.max(heroScrollOut * 0.35, bootOffset * 0.65)),
        layerExplode: clamp01(heroScrollOut * 0.2),
        chassisLift: bootOffset * 1.2,
        opacity: 1,
        interactive: bootComplete && heroScrollOut < 0.4,
      };
    }

    // 2. Active Transition Zone between Hero bottom and Skills slot entering viewport
    if (heroBottom <= vh * 0.95 && skillsTop > vh * 0.68) {
      const progressFromStart = Math.max(0, vh * 0.95 - heroBottom);
      const distanceToEnd = Math.max(0, skillsTop - vh * 0.68);
      const rawT = clamp01(
        progressFromStart / Math.max(1, progressFromStart + distanceToEnd)
      );
      const t = smoothstep(0, 1, rawT);

      // Bell curve scatter peaks in the middle of the flight (Principle & Track Record -> Skills entry)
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
        rotX: lerp(0.76, 0.66, t) + bellScatter * 0.24,
        rotY: lerp(0.04, -0.08, t) + bellScatter * 0.26,
        rotZ: lerp(-0.14, -0.06, t) - bellScatter * 0.14,
        scatter,
        layerExplode: clamp01(bellScatter * 0.55),
        chassisLift: bellScatter * 0.45,
        opacity: 1,
        interactive: false,
      };
    }

    // 3. Docked inside [02] Skills ('06 The whole board') and smoothly gliding out into [03] Focus
    if (skillsBottom > -vh * 0.08 && skillsTop <= vh * 0.68) {
      const exitProgress = smoothstep(vh * 0.32, -vh * 0.06, skillsBottom);
      const settleProgress = smoothstep(vh * 0.68, vh * 0.34, skillsTop);
      const entryScatter = (1 - settleProgress) * 0.42;
      const explodeScaleFactor = 1 - manualLayerExplode * 0.14;
      const explodeYOffset = manualLayerExplode * 20;

      return {
        stage: exitProgress > 0.85 ? 'hidden' : 'skills',
        centerX: skillsCenter.x + exitProgress * 56,
        centerY: skillsCenter.y + explodeYOffset - exitProgress * 85,
        targetWidthPx:
          skillsCenter.w * explodeScaleFactor * (1 - exitProgress * 0.12),
        rotX: lerp(0.68, 0.94, exitProgress) + manualLayerExplode * 0.16,
        rotY: lerp(-0.08, 0.16, exitProgress) - manualLayerExplode * 0.18,
        rotZ: lerp(-0.06, 0.12, exitProgress),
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
    rotX: 0.85,
    rotY: 0.15,
    rotZ: 0.08,
    scatter: 0.6,
    layerExplode: 0,
    chassisLift: 0,
    opacity: 0,
    interactive: false,
  };
}
