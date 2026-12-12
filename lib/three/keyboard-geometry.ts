import * as THREE from 'three';
import type { KeyColorTone, SkillKeyItem } from '@/lib/portfolio-data';
import {
  CHASSIS_DEPTH,
  CHASSIS_WIDTH,
  computeKeyScatterProfile,
  getKeyRestPosition,
  type KeyScatterProfile,
} from '@/lib/keyboard-choreography';

export interface KeycapPalette {
  body: string;
  top: string;
  fg: string;
  accent: string;
}

/**
 * Candy-matte PBT mechanical keycap palette tuned for high contrast under ACESFilmic PBR lighting,
 * inspired directly by ops.siamparvez.com's iconic colorful 60-key silhouette.
 */
export const KEYCAP_PALETTES: Record<KeyColorTone, KeycapPalette> = {
  signal: { body: '#e64217', top: '#ff5224', fg: '#fff9f5', accent: '#111110' },
  status: { body: '#279933', top: '#33b842', fg: '#f6fff7', accent: '#102914' },
  cobalt: { body: '#2659d8', top: '#356ef5', fg: '#f5f8ff', accent: '#0e1d4a' },
  amber: { body: '#d48b13', top: '#f0a61d', fg: '#16130e', accent: '#3d2704' },
  violet: { body: '#6b3cd4', top: '#804ef0', fg: '#faf7ff', accent: '#23104c' },
  teal: { body: '#12857b', top: '#18a397', fg: '#f2fffe', accent: '#08332f' },
  crimson: { body: '#c42748', top: '#e0355a', fg: '#fff5f7', accent: '#3d0914' },
  charcoal: { body: '#242422', top: '#30302d', fg: '#f5f5f0', accent: '#ff4a1c' },
  paper: { body: '#deded7', top: '#f0f0e9', fg: '#111110', accent: '#ff4a1c' },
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
 * Builds a realistic sculpted PBT SA/DSA-inspired tapered mechanical keycap BufferGeometry
 * with bevelled upper shoulder, tapered skirt walls, and top face UVs cleanly mapped 0..1.
 * Bottom pivot sits cleanly at y = 0 so it grounds flush on the switch stem.
 */
export function createSculptedKeycapGeometry(
  baseSize = 0.9,
  topSize = 0.72,
  height = 0.48
): THREE.BufferGeometry {
  // Start from a subdivided box so we can taper smoothly and preserve clean face groups & UVs
  const geo = new THREE.BoxGeometry(baseSize, height, baseSize, 4, 2, 4);
  const pos = geo.attributes.position;

  const halfBase = baseSize / 2;
  const halfTop = topSize / 2;
  const halfH = height / 2;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    // Normalized height t: 0 at base, 1 at top
    const t = (y + halfH) / height;
    // Slight curved profile along sidewalls
    const scale = 1 - (1 - halfTop / halfBase) * Math.pow(t, 1.15);

    let nx = x * scale;
    let nz = z * scale;
    let ny = y + halfH; // shift pivot to bottom-center (y = 0..height)

    // Subtle rounded corner softening on horizontal perimeter
    const rx = nx / (halfBase * scale || 1);
    const rz = nz / (halfBase * scale || 1);
    const cornerDist = Math.max(Math.abs(rx), Math.abs(rz));
    if (cornerDist > 0.85) {
      const radial = Math.hypot(rx, rz);
      if (radial > 1.06) {
        const pull = 1.06 / radial;
        nx *= pull;
        nz *= pull;
      }
    }

    // Subtle ergonomic concave finger dish on the top face
    if (t > 0.95) {
      const distFromCenter = Math.hypot(nx / halfTop, nz / halfTop);
      const dish = Math.max(0, 1 - distFromCenter * distFromCenter) * 0.038;
      ny -= dish;
    }

    pos.setXYZ(i, nx, ny, nz);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Generates a crisp procedural micro-matte bump/roughness texture for the CNC aluminum
 * chassis and brushed switch plate (zero external files).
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
      const shade = 112 + ((y * 37) % 32);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
    // Subtle PCB grid micro-traces
    ctx.strokeStyle = 'rgba(200,200,200,0.12)';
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
  tex.repeat.set(3, 1.5);
  return tex;
}

/**
 * Draws a razor-sharp procedural 256x256 PBT keycap top legend texture with
 * category-specific geometric tech emblem + bold shortTag + corner keycap sub-legend.
 */
export function createKeycapTopTexture(
  key: SkillKeyItem,
  maxAnisotropy = 4
): THREE.CanvasTexture {
  const palette = KEYCAP_PALETTES[key.tone];
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Rich matte keycap dish gradient
    const grad = ctx.createRadialGradient(
      size * 0.45,
      size * 0.38,
      14,
      size * 0.5,
      size * 0.5,
      size * 0.72
    );
    grad.addColorStop(0, palette.top);
    grad.addColorStop(1, palette.body);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle crisp inner dish border
    ctx.strokeStyle =
      palette.fg === '#111110' || palette.fg === '#16130e'
        ? 'rgba(17,17,16,0.16)'
        : 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 18, size - 36, size - 36);

    // Top-left physical key sub-legend
    ctx.fillStyle = palette.fg;
    ctx.globalAlpha = 0.58;
    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(key.keyLabel.slice(0, 3), 30, 26);

    // Top-right mini category indicator glyph (crisp geometric pixel badge)
    ctx.globalAlpha = 0.82;
    drawCategoryEmblem(ctx, key.category, 204, 42, palette.fg);

    // Center bold icon / tag legend
    ctx.globalAlpha = 1;
    ctx.fillStyle = palette.fg;
    const tag = key.shortTag.toUpperCase();
    const fontSize = tag.length <= 2 ? 90 : tag.length === 3 ? 72 : 56;
    ctx.font = `800 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tag, size / 2, size * 0.57);

    // Bottom subtle accent bar
    ctx.fillStyle = palette.fg;
    ctx.globalAlpha = 0.32;
    ctx.fillRect(size * 0.32, size - 38, size * 0.36, 7);
    ctx.globalAlpha = 1;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.max(1, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

function drawCategoryEmblem(
  ctx: CanvasRenderingContext2D,
  category: string,
  cx: number,
  cy: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 4;

  const lower = category.toLowerCase();
  if (lower.includes('security') || lower.includes('cyber')) {
    // Crisp shield silhouette
    ctx.beginPath();
    ctx.moveTo(cx, cy - 14);
    ctx.lineTo(cx + 12, cy - 9);
    ctx.lineTo(cx + 10, cy + 4);
    ctx.lineTo(cx, cy + 14);
    ctx.lineTo(cx - 10, cy + 4);
    ctx.lineTo(cx - 12, cy - 9);
    ctx.closePath();
    ctx.stroke();
  } else if (lower.includes('cloud') || lower.includes('linux')) {
    // Crisp terminal prompt >_
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy - 8);
    ctx.lineTo(cx - 3, cy);
    ctx.lineTo(cx - 12, cy + 8);
    ctx.moveTo(cx + 1, cy + 8);
    ctx.lineTo(cx + 13, cy + 8);
    ctx.stroke();
  } else if (lower.includes('web') || lower.includes('frontend')) {
    // Crisp code chevrons <>
    ctx.beginPath();
    ctx.moveTo(cx - 4, cy - 9);
    ctx.lineTo(cx - 13, cy);
    ctx.lineTo(cx - 4, cy + 9);
    ctx.moveTo(cx + 4, cy - 9);
    ctx.lineTo(cx + 13, cy);
    ctx.lineTo(cx + 4, cy + 9);
    ctx.stroke();
  } else if (lower.includes('design')) {
    // Crisp diamond prism
    ctx.beginPath();
    ctx.moveTo(cx, cy - 12);
    ctx.lineTo(cx + 12, cy);
    ctx.lineTo(cx, cy + 12);
    ctx.lineTo(cx - 12, cy);
    ctx.closePath();
    ctx.stroke();
  } else {
    // Crisp square node
    ctx.strokeRect(cx - 9, cy - 9, 18, 18);
    ctx.fillRect(cx - 3, cy - 3, 6, 6);
  }
  ctx.restore();
}

export interface Keyboard3DKeyNode {
  keyItem: SkillKeyItem;
  mesh: THREE.Mesh;
  sideMaterial: THREE.MeshStandardMaterial;
  topMaterial: THREE.MeshStandardMaterial;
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
 * Builds the complete composite 4-layer procedural 3D mechanical keyboard:
 * - Layer 0: Signal-orange extruded bottom accent baseplate (synced to live CSS --signal!)
 * - Layer 1: Matte-black CNC aluminum outer case with recessed keywell & status LED bar
 * - Layer 2: Brushed steel switch plate + 60 instanced tactile MX switch stems
 * - Layer 3: 60 individual sculpted PBT keycaps with crisp procedural legends & spring physics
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
  // LAYER 0: Iconic Signal-Orange Bottom Accent Rim (offset proud beneath case)
  // =========================================================================
  const accentShape = createRoundedRectShape(
    CHASSIS_WIDTH + 0.36,
    CHASSIS_DEPTH + 0.36,
    0.72
  );
  const accentGeo = new THREE.ExtrudeGeometry(accentShape, {
    depth: 0.34,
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
    roughness: 0.32,
    metalness: 0.14,
  });
  disposableMaterials.push(accentBaseMaterial);

  const accentMesh = new THREE.Mesh(accentGeo, accentBaseMaterial);
  // Slight intentional neo-brutalist forward/down offset so the bright rim frames the case
  accentMesh.position.set(0.08, -0.34, 0.18);
  accentMesh.receiveShadow = true;
  accentMesh.castShadow = true;
  layerBottomAccent.add(accentMesh);

  // =========================================================================
  // LAYER 1: Matte-Black CNC Aluminum Top Case + Status Bar Details
  // =========================================================================
  const caseShape = createRoundedRectShape(CHASSIS_WIDTH, CHASSIS_DEPTH, 0.56);
  const caseGeo = new THREE.ExtrudeGeometry(caseShape, {
    depth: 0.62,
    bevelEnabled: true,
    bevelThickness: 0.11,
    bevelSize: 0.1,
    bevelSegments: 3,
  });
  caseGeo.rotateX(Math.PI / 2);
  caseGeo.computeBoundingSphere();
  disposableGeometries.push(caseGeo);

  const caseMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#161615'),
    roughness: 0.48,
    metalness: 0.38,
    bumpMap: brushedMap,
    bumpScale: 0.012,
  });
  disposableMaterials.push(caseMaterial);

  const caseMesh = new THREE.Mesh(caseGeo, caseMaterial);
  caseMesh.position.set(0, 0.32, 0);
  caseMesh.receiveShadow = true;
  caseMesh.castShadow = true;
  layerChassisFrame.add(caseMesh);

  // Recessed dark matte keywell bed inside the CNC bezel
  const wellGeo = new THREE.BoxGeometry(CHASSIS_WIDTH - 0.62, 0.08, CHASSIS_DEPTH - 0.62);
  const wellMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#0c0c0b'),
    roughness: 0.82,
    metalness: 0.12,
  });
  disposableGeometries.push(wellGeo);
  disposableMaterials.push(wellMat);
  const wellMesh = new THREE.Mesh(wellGeo, wellMat);
  wellMesh.position.set(0, 0.36, 0);
  wellMesh.receiveShadow = true;
  layerChassisFrame.add(wellMesh);

  // Subtle top-edge USB-C port bezel & status LED bar (accent detail)
  const usbGeo = new THREE.BoxGeometry(0.95, 0.18, 0.18);
  const usbMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#7a7a76'),
    roughness: 0.22,
    metalness: 0.9,
  });
  disposableGeometries.push(usbGeo);
  disposableMaterials.push(usbMat);
  const usbMesh = new THREE.Mesh(usbGeo, usbMat);
  usbMesh.position.set(-4.2, -0.02, -CHASSIS_DEPTH / 2 - 0.06);
  layerChassisFrame.add(usbMesh);

  // =========================================================================
  // LAYER 2: Brushed Steel Switch Plate + 60 Instanced Tactile MX Switches
  // =========================================================================
  const plateGeo = new THREE.BoxGeometry(CHASSIS_WIDTH - 0.72, 0.07, CHASSIS_DEPTH - 0.72);
  const plateMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#2c2d30'),
    roughness: 0.26,
    metalness: 0.85,
    bumpMap: brushedMap,
    bumpScale: 0.018,
  });
  disposableGeometries.push(plateGeo);
  disposableMaterials.push(plateMat);

  const plateMesh = new THREE.Mesh(plateGeo, plateMat);
  plateMesh.position.set(0, 0.42, 0);
  plateMesh.receiveShadow = true;
  layerSwitchPlate.add(plateMesh);

  // InstancedMesh for 60 tactile MX switch housings (revealed cleanly when layers explode!)
  const switchHousingGeo = new THREE.BoxGeometry(0.54, 0.24, 0.54);
  const switchHousingMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1c1c1b'),
    roughness: 0.55,
    metalness: 0.2,
  });
  disposableGeometries.push(switchHousingGeo);
  disposableMaterials.push(switchHousingMat);

  const switchStemsGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.24, 8);
  const switchStemsMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(signalHex),
    roughness: 0.35,
    metalness: 0.1,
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

  const dummy = new THREE.Object3D();
  keyboardKeys.forEach((keyItem, idx) => {
    const pos = getKeyRestPosition(keyItem.row, keyItem.col);
    dummy.position.set(pos.x, 0.54, pos.z);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    switchHousingInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(pos.x, 0.68, pos.z);
    dummy.updateMatrix();
    switchStemInst.setMatrixAt(idx, dummy.matrix);
  });
  switchHousingInst.instanceMatrix.needsUpdate = true;
  switchStemInst.instanceMatrix.needsUpdate = true;
  switchHousingInst.computeBoundingSphere();
  switchStemInst.computeBoundingSphere();
  layerSwitchPlate.add(switchHousingInst, switchStemInst);

  // =========================================================================
  // LAYER 3: 60 Sculpted PBR Mechanical Keycaps
  // =========================================================================
  const sharedKeycapGeo = createSculptedKeycapGeometry(0.92, 0.74, 0.48);
  disposableGeometries.push(sharedKeycapGeo);

  const keys: Keyboard3DKeyNode[] = [];
  const interactableMeshes: THREE.Mesh[] = [];

  keyboardKeys.forEach((keyItem, index) => {
    const palette = KEYCAP_PALETTES[keyItem.tone];
    const topTexture = createKeycapTopTexture(keyItem, maxAniso);
    disposableTextures.push(topTexture);

    const sideMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.body),
      roughness: 0.44,
      metalness: 0.08,
    });
    const topMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xffffff),
      map: topTexture,
      roughness: 0.36,
      metalness: 0.06,
    });
    disposableMaterials.push(sideMaterial, topMaterial);

    // BoxGeometry material groups: [right, left, top, bottom, front, back]
    const materials = [
      sideMaterial,
      sideMaterial,
      topMaterial,
      sideMaterial,
      sideMaterial,
      sideMaterial,
    ];

    const mesh = new THREE.Mesh(sharedKeycapGeo, materials);
    const { x, z, rowTilt } = getKeyRestPosition(keyItem.row, keyItem.col);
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
      scatter: computeKeyScatterProfile(index, keyItem.row, keyItem.col),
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
