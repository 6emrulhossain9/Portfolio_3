import test from 'node:test';
import assert from 'node:assert/strict';
import {
  KEYBOARD_COLS,
  KEYBOARD_ROWS,
  getKeyRestPosition,
  computeKeyScatterProfile,
  evaluateKeyWaveScatter,
  stepSpring,
  computeKeyboardStagePose,
} from './keyboard-choreography';

test('getKeyRestPosition centers the 6x16u 75% board symmetrically around origin and aligns wide keys', () => {
  const topLeft = getKeyRestPosition(0, 0, 1);
  const bottomRight = getKeyRestPosition(KEYBOARD_ROWS - 1, KEYBOARD_COLS - 1, 1);
  assert.ok(Math.abs(topLeft.x + bottomRight.x) < 1e-6);
  assert.ok(Math.abs(topLeft.z + bottomRight.z) < 1e-6);
  assert.ok(topLeft.x < 0 && bottomRight.x > 0);
  assert.ok(topLeft.z < 0 && bottomRight.z > 0);

  // 6.25u Spacebar at colOffset 3.75 spans [3.75, 10.0] -> center 6.875u (just left of 8.0u center)
  const spacePos = getKeyRestPosition(5, 3.75, 6.25);
  assert.ok(spacePos.x < 0 && spacePos.x > -2.0);
  assert.equal(spacePos.z, bottomRight.z);
});

test('computeKeyScatterProfile is deterministic and elevates keys upward', () => {
  const a = computeKeyScatterProfile(7, 0, 7, 1);
  const b = computeKeyScatterProfile(7, 0, 7, 1);
  assert.deepEqual(a, b);
  assert.ok(a.offsetY > 2.0, 'scattered keycaps must lift above the switch plate');
  assert.ok(a.waveDelay >= 0 && a.waveDelay <= 1);
});

test('evaluateKeyWaveScatter returns 0 at rest, 1 at peak, and staggers mid-wave', () => {
  assert.equal(evaluateKeyWaveScatter(0, 0.2), 0);
  assert.equal(evaluateKeyWaveScatter(1, 0.2), 1);
  const earlyKey = evaluateKeyWaveScatter(0.45, 0.05);
  const lateKey = evaluateKeyWaveScatter(0.45, 0.45);
  assert.ok(earlyKey > lateKey, 'earlier wave keys should lead later wave keys');
});

test('stepSpring converges smoothly toward target depression depth', () => {
  let val = 0;
  let vel = 0;
  for (let i = 0; i < 40; i++) {
    const next = stepSpring(val, vel, -0.22, 320, 18, 1 / 60);
    val = next.value;
    vel = next.velocity;
  }
  assert.ok(Math.abs(val - -0.22) < 0.01, `expected convergence near -0.22, got ${val}`);
});

test('computeKeyboardStagePose transitions cleanly across hero, exploded flight, skills dock, hidden, and footer', () => {
  const viewport = { width: 1440, height: 900 };

  // 1. Hero docked
  const heroPose = computeKeyboardStagePose({
    heroRect: { left: 760, top: 540, width: 440, height: 240 },
    skillsRect: { left: 740, top: 2100, width: 560, height: 340 },
    footerRect: { left: 760, top: 6800, width: 540, height: 320 },
    viewport,
    bootComplete: true,
  });
  assert.equal(heroPose.stage, 'hero');
  assert.equal(heroPose.opacity, 1);
  assert.equal(heroPose.interactive, true);

  // 2. Exploded transition between Hero and Skills
  const midFlightPose = computeKeyboardStagePose({
    heroRect: { left: 760, top: -480, width: 440, height: 240 },
    skillsRect: { left: 740, top: 1280, width: 560, height: 340 },
    footerRect: { left: 760, top: 5200, width: 540, height: 320 },
    viewport,
    bootComplete: true,
  });
  assert.equal(midFlightPose.stage, 'transition-skills');
  assert.ok(midFlightPose.scatter > 0.3, `expected exploded scatter in mid-flight, got ${midFlightPose.scatter}`);

  // 3. Docked in Skills with manual layer explosion
  const skillsPose = computeKeyboardStagePose({
    heroRect: { left: 760, top: -1500, width: 440, height: 240 },
    skillsRect: { left: 740, top: 240, width: 560, height: 340 },
    footerRect: { left: 760, top: 4400, width: 540, height: 320 },
    viewport,
    manualLayerExplode: 1,
    bootComplete: true,
  });
  assert.equal(skillsPose.stage, 'skills');
  assert.equal(skillsPose.layerExplode, 1);
  assert.equal(skillsPose.interactive, true);

  // 4. Hidden during Focus/Work/Experience middle sections
  const hiddenPose = computeKeyboardStagePose({
    heroRect: { left: 760, top: -3200, width: 440, height: 240 },
    skillsRect: { left: 740, top: -1200, width: 560, height: 340 },
    footerRect: { left: 760, top: 2400, width: 540, height: 320 },
    viewport,
    bootComplete: true,
  });
  assert.equal(hiddenPose.stage, 'hidden');
  assert.equal(hiddenPose.opacity, 0);

  // 5. Footer wave assembly when Footer enters viewport
  const footerEntering = computeKeyboardStagePose({
    heroRect: { left: 760, top: -5400, width: 440, height: 240 },
    skillsRect: { left: 740, top: -3400, width: 560, height: 340 },
    footerRect: { left: 760, top: 760, width: 540, height: 320 },
    viewport,
    bootComplete: true,
  });
  assert.equal(footerEntering.stage, 'footer');
  assert.ok(footerEntering.scatter > 0.4, 'footer entry should rain keycaps into place');

  const footerSettled = computeKeyboardStagePose({
    heroRect: { left: 760, top: -5900, width: 440, height: 240 },
    skillsRect: { left: 740, top: -3900, width: 560, height: 340 },
    footerRect: { left: 760, top: 280, width: 540, height: 320 },
    viewport,
    bootComplete: true,
  });
  assert.equal(footerSettled.stage, 'footer');
  assert.equal(footerSettled.scatter, 0);
  assert.equal(footerSettled.interactive, true);
});
