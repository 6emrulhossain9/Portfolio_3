import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

let cachedSoftwareGl: boolean | null = null;

/**
 * Detects software WebGL renderers (SwiftShader, llvmpipe, softpipe, WARP)
 * from the actual GPU renderer string so rendering cost adapts without altering scene content.
 */
export function detectSoftwareWebGL(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return true;
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = true;
    return true;
  }
}

/**
 * Creates a standardized ACESFilmic WebGLRenderer with RoomEnvironment PBR reflections
 * and balanced studio specular lighting calibrated for glossy mechanical keycaps.
 */
export function createStudioRenderer(
  container: HTMLElement,
  options: { alpha?: boolean } = {}
): {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  isSoftwareGl: boolean;
  disposeEnvironment: () => void;
} {
  const isSoftwareGl = detectSoftwareWebGL();
  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: options.alpha ?? true,
    powerPreference: 'high-performance',
  });

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.setPixelRatio(
    isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
  );
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);

  const width = Math.max(1, container.clientWidth || window.innerWidth);
  const height = Math.max(1, container.clientHeight || window.innerHeight);
  renderer.setSize(width, height, false);
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // Procedural studio environment map for rich glossy clearcoat & CNC metallic reflections
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.035);
  scene.environment = envTarget.texture;
  pmremGenerator.dispose();

  // Balanced 3-point warm/cool studio rig with crisp overhead specular catchlight
  const hemiLight = new THREE.HemisphereLight(0xe4eeff, 0x221f1c, 0.72);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.55);
  keyLight.position.set(11, 20, 14);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 48;
    keyLight.shadow.camera.left = -14;
    keyLight.shadow.camera.right = 14;
    keyLight.shadow.camera.top = 14;
    keyLight.shadow.camera.bottom = -14;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xdbe8ff, 1.05);
  rimLight.position.set(-14, 10, -10);
  scene.add(rimLight);

  const disposeEnvironment = () => {
    envTarget.dispose();
    scene.environment = null;
  };

  return { renderer, scene, isSoftwareGl, disposeEnvironment };
}

/**
 * Software-WebGL fenceSync frame pacer so headless/SwiftShader browsers never starve
 * main-thread scrolling, UI events, or screenshot captures.
 */
export function scheduleAfterSoftwareDraw(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  registerTimer: (id: number) => void
): void {
  const gl = renderer.getContext() as WebGL2RenderingContext | null;
  if (!gl || typeof gl.fenceSync !== 'function') {
    registerTimer(window.setTimeout(cb, 85));
    return;
  }

  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  if (!sync) {
    registerTimer(window.setTimeout(cb, 85));
    return;
  }

  const poll = () => {
    const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
    if (state === gl.UNSIGNALED) {
      registerTimer(window.setTimeout(poll, 6));
    } else {
      gl.deleteSync(sync);
      registerTimer(window.setTimeout(cb, 80));
    }
  };

  registerTimer(window.setTimeout(poll, 6));
}

// =========================================================================
// PROCEDURAL WEB AUDIO MECHANICAL SWITCH SYNTHESIZER (ZERO EXTERNAL FILES)
// =========================================================================
let sharedAudioCtx: AudioContext | null = null;
let noiseBufferCache: AudioBuffer | null = null;

function ensureAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume();
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

function getTransientNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBufferCache && noiseBufferCache.sampleRate === ctx.sampleRate) {
    return noiseBufferCache;
  }
  const length = Math.floor(ctx.sampleRate * 0.035);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    const env = Math.pow(1 - i / length, 2.4);
    data[i] = (Math.random() * 2 - 1) * env;
  }
  noiseBufferCache = buffer;
  return buffer;
}

/**
 * Unlocks Web Audio cleanly on first user gesture so hover tactile sounds fire seamlessly.
 */
export function unlockMechanicalAudio(): void {
  ensureAudioContext();
}

/**
 * Synthesizes a light, crisp, tactile mechanical hover tick (subtle lubricated switch bump)
 * when gliding the cursor across individual 3D keycaps.
 */
export function playMechanicalHoverSound(pitchOffset = 0, isWide = false): void {
  const ctx = ensureAudioContext();
  if (!ctx || ctx.state !== 'running') return;
  try {
    const now = ctx.currentTime;

    // Crisp micro-tactile leaf bump (filtered noise burst)
    const noise = ctx.createBufferSource();
    noise.buffer = getTransientNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(
      (isWide ? 1650 : 2400) + (pitchOffset % 7) * 140,
      now
    );
    filter.Q.setValueAtTime(2.6, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(0.055, now + 0.002);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.024);

    // Warm subtle PBT housing resonance ping
    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = 'triangle';
    const baseFreq = (isWide ? 240 : 380) + (pitchOffset % 11) * 18;
    osc.frequency.setValueAtTime(baseFreq * 1.25, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.65, now + 0.022);

    oGain.gain.setValueAtTime(0.0001, now);
    oGain.gain.linearRampToValueAtTime(0.038, now + 0.002);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.03);
  } catch {
    // Ignore autoplay-blocked audio errors
  }
}

/**
 * Synthesizes a deep, satisfying mechanical keycap bottom-out "thock" for clicks and typing,
 * with deeper stabilized resonance for wide keys like the 6.25u Spacebar and Enter.
 */
export function playMechanicalSwitchSound(pitchOffset = 0, uWidth = 1): void {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const isSpacebar = uWidth >= 4;
    const isModifier = uWidth >= 1.5 && uWidth < 4;

    // 1. Deep PBT body thock
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const baseFreq = isSpacebar
      ? 130
      : isModifier
        ? 168 + (pitchOffset % 5) * 8
        : 205 + (pitchOffset % 9) * 11;
    osc.frequency.setValueAtTime(baseFreq * 1.5, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.4, now + 0.055);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(isSpacebar ? 0.13 : 0.095, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.068);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.072);

    // 2. Crisp tactile stem click transient
    const noise = ctx.createBufferSource();
    noise.buffer = getTransientNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(
      isSpacebar ? 1200 : 1950 + (pitchOffset % 6) * 130,
      now
    );
    filter.Q.setValueAtTime(1.8, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(0.085, now + 0.002);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.03);
  } catch {
    // Ignore audio errors when autoplay is blocked
  }
}
