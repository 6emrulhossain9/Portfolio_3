import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  KEYBOARD_KEYS,
  CERTIFICATIONS,
} from './portfolio-data';
import {
  filterProjects,
  findKeyByPhysicalCode,
  findKeyBySkillName,
  getVisibleCertifications,
  isValidHexColor,
  getContrastInkForHex,
  formatDhakaTime,
  getAdjacentKey,
} from './portfolio-utils';

test('filterProjects returns all projects for "all" and filters accurately by category', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, PROJECTS.length);
  const web = filterProjects(PROJECTS, 'web');
  assert.ok(web.length >= 2);
  assert.ok(web.every((p) => p.filterGroup === 'web'));

  const security = filterProjects(PROJECTS, 'security');
  assert.ok(security.length >= 1);
  assert.ok(security.every((p) => p.filterGroup === 'security'));

  const systems = filterProjects(PROJECTS, 'systems');
  assert.ok(systems.length >= 1);
  assert.ok(systems.every((p) => p.filterGroup === 'systems'));
});

test('KEYBOARD_KEYS has 84 unique 75% ANSI keys with exact 16u row widths and 6.25u Spacebar', () => {
  assert.equal(KEYBOARD_KEYS.length, 84);
  const uniqueIds = new Set(KEYBOARD_KEYS.map((k) => k.id));
  assert.equal(uniqueIds.size, 84);

  for (let row = 0; row < 6; row++) {
    const rowKeys = KEYBOARD_KEYS.filter((k) => k.row === row);
    const totalUnits = rowKeys.reduce((acc, k) => acc + k.uWidth, 0);
    assert.ok(
      Math.abs(totalUnits - 16) < 1e-6,
      `Row ${row} expected 16u total width, got ${totalUnits}`
    );
  }

  const spacebar = KEYBOARD_KEYS.find((k) => k.keyCode === 'Space');
  assert.ok(spacebar, '75% keyboard must include a Spacebar key');
  assert.equal(spacebar.uWidth, 6.25);

  const nmapKey = findKeyBySkillName(KEYBOARD_KEYS, 'Nmap');
  assert.ok(nmapKey);
  assert.equal(nmapKey.name, 'Nmap');

  const keyByCode = findKeyByPhysicalCode(KEYBOARD_KEYS, nmapKey.keyCode);
  assert.equal(keyByCode?.id, nmapKey.id);
});

test('getAdjacentKey wraps around cleanly in both directions', () => {
  const first = KEYBOARD_KEYS[0];
  const last = KEYBOARD_KEYS[KEYBOARD_KEYS.length - 1];
  assert.equal(getAdjacentKey(KEYBOARD_KEYS, first.id, -1).id, last.id);
  assert.equal(getAdjacentKey(KEYBOARD_KEYS, last.id, 1).id, first.id);
});

test('getVisibleCertifications slices to featured count and expands to all 12', () => {
  assert.equal(CERTIFICATIONS.length, 12);
  assert.equal(getVisibleCertifications(CERTIFICATIONS, false, 4).length, 4);
  assert.equal(getVisibleCertifications(CERTIFICATIONS, true, 4).length, 12);
});

test('isValidHexColor and getContrastInkForHex enforce accessible contrast', () => {
  assert.equal(isValidHexColor('#ff4a1c'), true);
  assert.equal(isValidHexColor('#111'), false);
  assert.equal(getContrastInkForHex('#f5f5f0'), '#111110');
  assert.equal(getContrastInkForHex('#111110'), '#f5f5f0');
  assert.equal(getContrastInkForHex('#1d4ed8'), '#f5f5f0');
});

test('formatDhakaTime returns formatted DAC HH:MM:SS string', () => {
  const sample = new Date('2026-08-15T12:30:45Z');
  const formatted = formatDhakaTime(sample);
  assert.match(formatted, /^DAC \d{2}:\d{2}:\d{2}$/);
  assert.equal(formatted, 'DAC 18:30:45');
});
