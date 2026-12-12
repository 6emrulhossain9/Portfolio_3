import * as THREE from 'three';
import type { KeyColorTone, SkillKeyItem } from '@/lib/portfolio-data';
import {
  CHASSIS_DEPTH,
  CHASSIS_WIDTH,
  KEY_PITCH,
  computeKeyScatterProfile,
  getKeyRestPosition,
  type KeyScatterProfile,
} from '@/lib/keyboard-choreography';
import { drawKeycapVectorIcon } from './keycap-icons';

export interface KeycapPalette {
  body: string;
  top: string;
  gloss: string;
  fg: string;
  accent: string;
}

/**
 * Rich, jewel-bright glossy mechanical keycap palette calibrated for ACESFilmic clearcoat PBR,
 * ensuring every single keycap pops crisply from its neighbors with unmistakable color distinction.
 */
export const KEYCAP_PALETTES: Record<KeyColorTone, KeycapPalette> = {
  signal: {
    body: '#e83e12',
    top: '#ff5524',
    gloss: '#ff7f54',
    fg: '#ffffff',
    accent: '#c22904',
  },
  status: {
    body: '#1c9638',
    top: '#26ba48',
    gloss: '#54db72',
    fg: '#ffffff',
    accent: '#126324',
  },
  cobalt: {
    body: '#1f54db',
    top: '#2d68ff',
    gloss: '#6694ff',
    fg: '#ffffff',
    accent: '#11338f',
  },
  amber: {
    body: '#e09609',
    top: '#ffb31a',
    gloss: '#ffd166',
    fg: '#12110e',
    accent: '#b57400',
  },
  violet: {
    body: '#6e36de',
    top: '#844aff',
    gloss: '#aa80ff',
    fg: '#ffffff',
    accent: '#4a1fa1',
  },
  teal: {
    body: '#0d8f86',
    top: '#12b3a7',
    gloss: '#4cdbd0',
    fg: '#ffffff',
    accent: '#075e58',
  },
  crimson: {
    body: '#c91e42',
    top: '#eb2a53',
    gloss: '#ff6685',
    fg: '#ffffff',
    accent: '#8a0f2a',
  },
  indigo: {
    body: '#3b42c4',
    top: '#4e57eb',
    gloss: '#7f87ff',
    fg: '#ffffff',
    accent: '#232885',
  },
  rose: {
    body: '#d62b70',
    top: '#f23d85',
    gloss: '#ff75ac',
    fg: '#ffffff',
    accent: '#911648',
  },
  lime: {
    body: '#5ba310',
    top: '#74c718',
    gloss: '#a4eb4b',
    fg: '#10140a',
    accent: '#3e7306',
  },
  charcoal: {
    body: '#1e1e1d',
    top: '#2b2b29',
    gloss: '#464642',
    fg: '#f7f7f2',
    accent: '#141413',
  },
  paper: {
    body: '#dfdfd7',
    top: '#f4f4ed',
    gloss: '#ffffff',
    fg: '#141412',
    accent: '#c7c7bd',
  },
};

/**
 * Builds a rounded rectangle THREE.Shape centered at (0, 0).
 */
export function createRoundedRectShape(
  width: number,
  height: number,
  radius: number
): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

/**
 * Builds a crisp, chunky, square-profile beveled mechanical keycap BufferGeometry
 * supporting any standard mechanical unit width (1u, 1.25u, 1.5u, 1.75u, 2u, 2.25u, 6.25u Spacebar).
 * Bottom pivot sits cleanly at y = 0 so it grounds flush on the switch stem.
 */
export function createSculptedKeycapGeometry(
  baseWidth = 0.96,
  baseDepth = 0.96,
  height = 0.46,
  isSpacebar = false
): THREE.BufferGeometry {
  const segX = isSpacebar ? 10 : 4;
  const geo = new THREE.BoxGeometry(baseWidth, height, baseDepth, segX, 3, 4);
  const pos = geo.attributes.position;

  const halfW = baseWidth / 2;
  const halfD = baseDepth / 2;
  const halfH = height / 2;

  // Tight, chunky square bevel: retains ~90% of base width/depth on top so keycaps read crisp & square!
  const inset = 0.058;
  const topHalfW = Math.max(0.2, halfW - inset);
  const topHalfD = Math.max(0.2, halfD - inset);
  const cornerTightness = 0.068;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    // Normalized height t: strictly clamped [0, 1] so negative float epsilon never produces NaN in Math.pow
    const t = Math.max(0, Math.min(1, (y + halfH) / height));

    // Slight crisp chamfered skirt taper
    const taper = Math.pow(t, 1.35);
    const scaleX = 1 - (1 - topHalfW / halfW) * taper;
    const scaleZ = 1 - (1 - topHalfD / halfD) * taper;

    let nx = x * scaleX;
    let nz = z * scaleZ;
    let ny = y + halfH; // bottom-center pivot y = 0..height

    // Subtle sharp square micro-bevel on outer corners (keeps unmistakable square silhouette!)
    const curHalfW = halfW * scaleX;
    const curHalfD = halfD * scaleZ;
    const dxCorner = Math.max(0, Math.abs(nx) - (curHalfW - cornerTightness));
    const dzCorner = Math.max(0, Math.abs(nz) - (curHalfD - cornerTightness));
    if (dxCorner > 0 && dzCorner > 0) {
      const dist = Math.hypot(dxCorner, dzCorner);
      if (dist > cornerTightness) {
        const pull = cornerTightness / dist;
        nx = Math.sign(nx) * (curHalfW - cornerTightness + dxCorner * pull);
        nz = Math.sign(nz) * (curHalfD - cornerTightness + dzCorner * pull);
      }
    }

    // Top surface sculpt: subtle thumb crown on Spacebar, crisp subtle spherical dish on regular caps
    if (t > 0.94) {
      if (isSpacebar) {
        const nzNorm = nz / (topHalfD || 1);
        const crown = Math.max(0, 1 - nzNorm * nzNorm) * 0.036;
        ny += crown;
      } else {
        const nxNorm = nx / (topHalfW || 1);
        const nzNorm = nz / (topHalfD || 1);
        const dish =
          Math.max(0, 1 - (nxNorm * nxNorm * 0.65 + nzNorm * nzNorm * 0.65)) *
          0.022;
        ny -= dish;
      }
    }

    pos.setXYZ(i, nx, ny, nz);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Generates a crisp procedural brushed anodized metal bump texture for the CNC case & steel switch plate.
 */
export function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const shade = 114 + ((y * 37) % 28);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
    ctx.strokeStyle = 'rgba(210,210,210,0.1)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 256; x += 16) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 1.5);
  return tex;
}

/**
 * Draws a razor-sharp, high-contrast procedural glossy keycap face texture
 * with authentic tool/brand vector icon, crisp physical sub-legend, and distinguishable tool tag.
 * Scales canvas aspect ratio cleanly with keycap uWidth so wide modifiers & 6.25u Spacebar never stretch!
 */
export function createKeycapTopTexture(
  key: SkillKeyItem,
  maxAnisotropy = 4
): THREE.CanvasTexture {
  const palette = KEYCAP_PALETTES[key.tone];
  const uW = key.uWidth || 1;
  const isSpacebar = key.iconId === 'spacebar' || uW >= 4;

  const texH = isSpacebar ? 256 : 320;
  const texW = isSpacebar
    ? 1280
    : Math.min(768, Math.max(320, Math.round(texH * uW)));

  const canvas = document.createElement('canvas');
  canvas.width = texW;
  canvas.height = texH;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // 1. Rich glossy enamel keycap base with bright upper-left specular sheen
    const baseGrad = ctx.createLinearGradient(0, 0, texW * 0.45, texH);
    baseGrad.addColorStop(0, palette.gloss);
    baseGrad.addColorStop(0.28, palette.top);
    baseGrad.addColorStop(1, palette.body);
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, texW, texH);

    // 2. Crisp glossy specular reflection band across top shoulder
    const sheenGrad = ctx.createLinearGradient(0, 0, 0, texH * 0.48);
    sheenGrad.addColorStop(0, 'rgba(255,255,255,0.28)');
    sheenGrad.addColorStop(0.55, 'rgba(255,255,255,0.06)');
    sheenGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(0, 0, texW, texH * 0.48);

    // 3. Sharp square inner bevel rim for unmistakable key-to-key separation
    const isLightFg = palette.fg === '#ffffff' || palette.fg === '#f7f7f2';
    ctx.strokeStyle = isLightFg
      ? 'rgba(255,255,255,0.26)'
      : 'rgba(17,17,16,0.2)';
    ctx.lineWidth = isSpacebar ? 6 : 8;
    const inset = isSpacebar ? 14 : 14;
    ctx.strokeRect(inset, inset, texW - inset * 2, texH - inset * 2);

    if (isSpacebar) {
      // Custom 6.25u Spacebar legend: crisp signal accent bars + terminal emblem + identity
      const barY = texH * 0.5;
      ctx.fillStyle = '#ff4a1c';
      ctx.fillRect(88, barY - 6, 170, 12);
      ctx.fillRect(texW - 258, barY - 6, 170, 12);

      // Centered crisp >_ terminal badge + bold engraving
      ctx.fillStyle = '#f7f7f2';
      ctx.font = '800 54px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('>_ EMRUL HOSSAIN · 75%', texW * 0.5, texH * 0.44);

      ctx.globalAlpha = 0.62;
      ctx.font = '700 28px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillText('CYBERSECURITY · CLOUD · WEB', texW * 0.5, texH * 0.74);
      ctx.globalAlpha = 1;
    } else if (uW >= 1.5) {
      // Wide modifier keycap (Tab, Caps, Shift, Enter, Backspace): icon left + crisp label right
      const iconR = texH * 0.25;
      const iconCx = texW * 0.3;
      const iconCy = texH * 0.52;

      // Top-left physical legend
      ctx.fillStyle = palette.fg;
      ctx.globalAlpha = 0.72;
      ctx.font = '800 30px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(key.keyLabel, 26, 22);
      ctx.globalAlpha = 1;

      // Subtle shadow behind icon for instant clarity
      ctx.save();
      ctx.shadowColor = isLightFg
        ? 'rgba(0,0,0,0.38)'
        : 'rgba(255,255,255,0.28)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;
      drawKeycapVectorIcon(
        ctx,
        key.iconId,
        iconCx,
        iconCy,
        iconR,
        palette.fg,
        palette.body
      );
      ctx.restore();

      // Right-aligned bold shortTag label
      ctx.fillStyle = palette.fg;
      ctx.font = '800 52px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(key.shortTag.toUpperCase(), texW * 0.48, texH * 0.54);
    } else {
      // Standard 1u & 1.25u square keycap: prominent centered REAL ICON + corner key + bottom tool tag
      // Top-left physical key legend
      ctx.fillStyle = palette.fg;
      ctx.globalAlpha = 0.72;
      ctx.font = '800 30px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(key.keyLabel.slice(0, 4), 26, 22);
      ctx.globalAlpha = 1;

      // Prominent centered real vector icon
      ctx.save();
      ctx.shadowColor = isLightFg
        ? 'rgba(0,0,0,0.42)'
        : 'rgba(255,255,255,0.25)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;
      drawKeycapVectorIcon(
        ctx,
        key.iconId,
        texW * 0.5,
        texH * 0.47,
        texH * 0.255,
        palette.fg,
        palette.body
      );
      ctx.restore();

      // Crisp bottom tool label so every single key is 100% distinguishable
      ctx.fillStyle = palette.fg;
      ctx.globalAlpha = 0.94;
      const tag = key.shortTag.toUpperCase();
      const tagSize = tag.length <= 3 ? 38 : tag.length === 4 ? 34 : 29;
      ctx.font = `800 ${tagSize}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(tag, texW * 0.5, texH - 22);
      ctx.globalAlpha = 1;
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.max(1, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

export interface Keyboard3DKeyNode {
  keyItem: SkillKeyItem;
  mesh: THREE.Mesh;
  sideMaterial: THREE.MeshPhysicalMaterial;
  topMaterial: THREE.MeshPhysicalMaterial;
  topTexture: THREE.CanvasTexture;
  restPos: THREE.Vector3;
  rowTilt: number;
  scatter: KeyScatterProfile;
  pressDepth: number;
  pressVelocity: number;
  isPressed: boolean;
  isHovered: boolean;
  isHighlighted: boolean;
}

export interface MechanicalKeyboard3DRig {
  root: THREE.Group;
  layerBottomAccent: THREE.Group;
  layerChassisFrame: THREE.Group;
  layerSwitchPlate: THREE.Group;
  layerKeycaps: THREE.Group;
  accentBaseMaterial: THREE.MeshStandardMaterial;
  keys: Keyboard3DKeyNode[];
  interactableMeshes: THREE.Mesh[];
  dispose: () => void;
}

/**
 * Builds the complete composite 4-layer procedural 3D 75% mechanical keyboard:
 * - Layer 0: Signal-orange extruded bottom accent baseplate (synced live to CSS --signal)
 * - Layer 1: Matte-black anodized CNC 75% outer case, recessed keywell, USB-C bezel & 3 status LEDs
 * - Layer 2: Brushed steel switch plate + 84 instanced MX tactile switches + metallic stabilizer wires
 * - Layer 3: 84 square, glossy clearcoat PBR keycaps (1u..6.25u Spacebar) with real vector icons
 */
export function buildMechanicalKeyboard3D(
  keyboardKeys: readonly SkillKeyItem[],
  renderer: THREE.WebGLRenderer,
  signalHex = '#ff4a1c'
): MechanicalKeyboard3DRig {
  const root = new THREE.Group();
  const layerBottomAccent = new THREE.Group();
  const layerChassisFrame = new THREE.Group();
  const layerSwitchPlate = new THREE.Group();
  const layerKeycaps = new THREE.Group();

  root.add(layerBottomAccent, layerChassisFrame, layerSwitchPlate, layerKeycaps);

  const disposableGeometries: THREE.BufferGeometry[] = [];
  const disposableMaterials: THREE.Material[] = [];
  const disposableTextures: THREE.Texture[] = [];

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const brushedMap = createBrushedMetalTexture();
  disposableTextures.push(brushedMap);

  // =========================================================================
  // LAYER 0: Iconic Signal-Orange Bottom Accent Baseplate
  // =========================================================================
  const accentShape = createRoundedRectShape(
    CHASSIS_WIDTH + 0.42,
    CHASSIS_DEPTH + 0.42,
    0.58
  );
  const accentGeo = new THREE.ExtrudeGeometry(accentShape, {
    depth: 0.36,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelSegments: 3,
  });
  accentGeo.rotateX(Math.PI / 2);
  accentGeo.computeBoundingSphere();
  disposableGeometries.push(accentGeo);

  const accentBaseMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(signalHex),
    roughness: 0.28,
    metalness: 0.14,
  });
  disposableMaterials.push(accentBaseMaterial);

  const accentMesh = new THREE.Mesh(accentGeo, accentBaseMaterial);
  accentMesh.position.set(0.1, -0.36, 0.22);
  accentMesh.receiveShadow = true;
  accentMesh.castShadow = true;
  layerBottomAccent.add(accentMesh);

  // =========================================================================
  // LAYER 1: Matte-Black CNC 75% Aluminum Outer Case + USB-C + Status LEDs
  // =========================================================================
  const caseShape = createRoundedRectShape(CHASSIS_WIDTH, CHASSIS_DEPTH, 0.44);
  const caseGeo = new THREE.ExtrudeGeometry(caseShape, {
    depth: 0.66,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.1,
    bevelSegments: 3,
  });
  caseGeo.rotateX(Math.PI / 2);
  caseGeo.computeBoundingSphere();
  disposableGeometries.push(caseGeo);

  const caseMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#131312'),
    roughness: 0.46,
    metalness: 0.42,
    bumpMap: brushedMap,
    bumpScale: 0.012,
  });
  disposableMaterials.push(caseMaterial);

  const caseMesh = new THREE.Mesh(caseGeo, caseMaterial);
  caseMesh.position.set(0, 0.34, 0);
  caseMesh.receiveShadow = true;
  caseMesh.castShadow = true;
  layerChassisFrame.add(caseMesh);

  // Recessed jet-black keywell so crisp gaps between square keycaps stay high-contrast
  const wellGeo = new THREE.BoxGeometry(
    CHASSIS_WIDTH - 0.56,
    0.08,
    CHASSIS_DEPTH - 0.56
  );
  const wellMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#090908'),
    roughness: 0.85,
    metalness: 0.1,
  });
  disposableGeometries.push(wellGeo);
  disposableMaterials.push(wellMat);
  const wellMesh = new THREE.Mesh(wellGeo, wellMat);
  wellMesh.position.set(0, 0.37, 0);
  wellMesh.receiveShadow = true;
  layerChassisFrame.add(wellMesh);

  // Brushed aluminum USB-C housing on rear-left edge
  const usbGeo = new THREE.BoxGeometry(1.05, 0.2, 0.2);
  const usbMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#8e8e8a'),
    roughness: 0.2,
    metalness: 0.92,
  });
  disposableGeometries.push(usbGeo);
  disposableMaterials.push(usbMat);
  const usbMesh = new THREE.Mesh(usbGeo, usbMat);
  usbMesh.position.set(-5.6, -0.02, -CHASSIS_DEPTH / 2 - 0.07);
  layerChassisFrame.add(usbMesh);

  // 3 crisp top-right status indicator LEDs on front bezel lip
  const ledGeo = new THREE.BoxGeometry(0.28, 0.06, 0.08);
  disposableGeometries.push(ledGeo);
  const ledColors = ['#2ead33', '#ff4a1c', '#3b82f6'];
  ledColors.forEach((hex, idx) => {
    const ledMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(hex),
      emissive: new THREE.Color(hex),
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.1,
    });
    disposableMaterials.push(ledMat);
    const led = new THREE.Mesh(ledGeo, ledMat);
    led.position.set(
      CHASSIS_WIDTH / 2 - 1.5 + idx * 0.44,
      0.43,
      -CHASSIS_DEPTH / 2 + 0.16
    );
    layerChassisFrame.add(led);
  });

  // =========================================================================
  // LAYER 2: Brushed Steel Switch Plate + 84 Instanced Tactile Switches + Stabilizers
  // =========================================================================
  const plateGeo = new THREE.BoxGeometry(
    CHASSIS_WIDTH - 0.66,
    0.07,
    CHASSIS_DEPTH - 0.66
  );
  const plateMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#28292c'),
    roughness: 0.25,
    metalness: 0.86,
    bumpMap: brushedMap,
    bumpScale: 0.016,
  });
  disposableGeometries.push(plateGeo);
  disposableMaterials.push(plateMat);

  const plateMesh = new THREE.Mesh(plateGeo, plateMat);
  plateMesh.position.set(0, 0.43, 0);
  plateMesh.receiveShadow = true;
  layerSwitchPlate.add(plateMesh);

  const switchHousingGeo = new THREE.BoxGeometry(0.56, 0.24, 0.56);
  const switchHousingMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#181817'),
    roughness: 0.52,
    metalness: 0.22,
  });
  disposableGeometries.push(switchHousingGeo);
  disposableMaterials.push(switchHousingMat);

  const switchStemsGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.24, 8);
  const switchStemsMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(signalHex),
    roughness: 0.32,
    metalness: 0.12,
  });
  disposableGeometries.push(switchStemsGeo);
  disposableMaterials.push(switchStemsMat);

  const switchHousingInst = new THREE.InstancedMesh(
    switchHousingGeo,
    switchHousingMat,
    keyboardKeys.length
  );
  const switchStemInst = new THREE.InstancedMesh(
    switchStemsGeo,
    switchStemsMat,
    keyboardKeys.length
  );

  // Stabilizer steel wire material for wide keys (Spacebar, Enter, Shift, Backspace)
  const stabWireMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#d4d4ce'),
    roughness: 0.18,
    metalness: 0.94,
  });
  disposableMaterials.push(stabWireMat);

  const dummy = new THREE.Object3D();
  keyboardKeys.forEach((keyItem, idx) => {
    const pos = getKeyRestPosition(
      keyItem.row,
      keyItem.colOffset,
      keyItem.uWidth
    );
    dummy.position.set(pos.x, 0.54, pos.z);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    switchHousingInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(pos.x, 0.68, pos.z);
    dummy.updateMatrix();
    switchStemInst.setMatrixAt(idx, dummy.matrix);

    // Add realistic steel stabilizer bars under >= 2u keys (Spacebar, Enter, L-Shift, Backspace)
    if (keyItem.uWidth >= 2) {
      const barSpan = (keyItem.uWidth - 0.8) * KEY_PITCH;
      const wireGeo = new THREE.CylinderGeometry(0.032, 0.032, barSpan, 8);
      wireGeo.rotateZ(Math.PI / 2);
      disposableGeometries.push(wireGeo);
      const wireMesh = new THREE.Mesh(wireGeo, stabWireMat);
      wireMesh.position.set(pos.x, 0.52, pos.z + 0.18);
      layerSwitchPlate.add(wireMesh);
    }
  });
  switchHousingInst.instanceMatrix.needsUpdate = true;
  switchStemInst.instanceMatrix.needsUpdate = true;
  switchHousingInst.computeBoundingSphere();
  switchStemInst.computeBoundingSphere();
  layerSwitchPlate.add(switchHousingInst, switchStemInst);

  // =========================================================================
  // LAYER 3: 84 Square, Shiny Clearcoat PBR Mechanical Keycaps (1u..6.25u)
  // =========================================================================
  const geometryByWidth = new Map<string, THREE.BufferGeometry>();
  const getGeometryForKey = (uWidth: number, isSpacebar: boolean) => {
    const cacheKey = `${uWidth.toFixed(2)}_${isSpacebar ? 'spc' : 'std'}`;
    let geo = geometryByWidth.get(cacheKey);
    if (!geo) {
      const gap = 0.075;
      const baseW = uWidth * KEY_PITCH - gap;
      const baseD = KEY_PITCH - gap;
      geo = createSculptedKeycapGeometry(
        baseW,
        baseD,
        isSpacebar ? 0.45 : 0.46,
        isSpacebar
      );
      geometryByWidth.set(cacheKey, geo);
      disposableGeometries.push(geo);
    }
    return geo;
  };

  const keys: Keyboard3DKeyNode[] = [];
  const interactableMeshes: THREE.Mesh[] = [];

  keyboardKeys.forEach((keyItem, index) => {
    const palette = KEYCAP_PALETTES[keyItem.tone];
    const isSpacebar = keyItem.iconId === 'spacebar' || keyItem.uWidth >= 4;
    const capGeo = getGeometryForKey(keyItem.uWidth, isSpacebar);
    const topTexture = createKeycapTopTexture(keyItem, maxAniso);
    disposableTextures.push(topTexture);

    // Glossy clearcoat PBR finish so every square keycap shines crisply under studio reflections
    const sideMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(palette.body),
      roughness: 0.24,
      metalness: 0.04,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      reflectivity: 0.88,
      envMapIntensity: 1.25,
    });
    const topMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xffffff),
      map: topTexture,
      roughness: 0.2,
      metalness: 0.03,
      clearcoat: 0.95,
      clearcoatRoughness: 0.1,
      reflectivity: 0.92,
      envMapIntensity: 1.35,
    });
    disposableMaterials.push(sideMaterial, topMaterial);

    const materials = [
      sideMaterial,
      sideMaterial,
      topMaterial,
      sideMaterial,
      sideMaterial,
      sideMaterial,
    ];

    const mesh = new THREE.Mesh(capGeo, materials);
    const { x, z, rowTilt } = getKeyRestPosition(
      keyItem.row,
      keyItem.colOffset,
      keyItem.uWidth
    );
    const restPos = new THREE.Vector3(x, 0.48, z);

    mesh.position.copy(restPos);
    mesh.rotation.x = rowTilt;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.keyIndex = index;
    mesh.userData.keyId = keyItem.id;

    layerKeycaps.add(mesh);
    interactableMeshes.push(mesh);

    keys.push({
      keyItem,
      mesh,
      sideMaterial,
      topMaterial,
      topTexture,
      restPos,
      rowTilt,
      scatter: computeKeyScatterProfile(
        index,
        keyItem.row,
        keyItem.colOffset,
        keyItem.uWidth
      ),
      pressDepth: 0,
      pressVelocity: 0,
      isPressed: false,
      isHovered: false,
      isHighlighted: false,
    });
  });

  const dispose = () => {
    disposableGeometries.forEach((g) => g.dispose());
    disposableMaterials.forEach((m) => m.dispose());
    disposableTextures.forEach((t) => t.dispose());
    root.clear();
  };

  return {
    root,
    layerBottomAccent,
    layerChassisFrame,
    layerSwitchPlate,
    layerKeycaps,
    accentBaseMaterial,
    keys,
    interactableMeshes,
    dispose,
  };
}
