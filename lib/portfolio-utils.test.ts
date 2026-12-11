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

test('KEYBOARD_KEYS has 60 unique keys and lookup helpers resolve physical codes and skill names', () => {
  assert.equal(KEYBOARD_KEYS.length, 60);
  const uniqueIds = new Set(KEYBOARD_KEYS.map((k) => k.id));
  assert.equal(uniqueIds.size, 60);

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
