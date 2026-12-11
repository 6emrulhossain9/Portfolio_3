import type { ProjectItem, ProjectFilter, SkillKeyItem, CertificationItem } from './portfolio-data';

export function filterProjects(
  projects: readonly ProjectItem[],
  filter: ProjectFilter
): ProjectItem[] {
  if (filter === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.filterGroup === filter);
}

export function findKeyByPhysicalCode(
  keys: readonly SkillKeyItem[],
  code: string
): SkillKeyItem | undefined {
  const normalized = code.toLowerCase();
  return keys.find((k) => k.keyCode.toLowerCase() === normalized);
}

export function findKeyBySkillName(
  keys: readonly SkillKeyItem[],
  skillName: string
): SkillKeyItem | undefined {
  const target = skillName.trim().toLowerCase();
  return keys.find(
    (k) =>
      k.name.toLowerCase() === target ||
      k.aliases.some((alias) => alias.toLowerCase() === target)
  );
}

export function getVisibleCertifications(
  certifications: readonly CertificationItem[],
  showAll: boolean,
  featuredCount = 4
): CertificationItem[] {
  if (showAll) {
    return [...certifications];
  }
  return certifications.slice(0, featuredCount);
}

export function isValidHexColor(value: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(value.trim());
}

/**
 * Computes relative luminance (WCAG 2.1) and returns high-contrast foreground ink
 * so custom theme accent colors always maintain readable text contrast.
 */
export function getContrastInkForHex(hex: string): '#111110' | '#f5f5f0' {
  if (!isValidHexColor(hex)) {
    return '#111110';
  }
  const clean = hex.trim().slice(1);
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  const luminance =
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  return luminance > 0.34 ? '#111110' : '#f5f5f0';
}

export function formatDhakaTime(date: Date): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dhaka',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    return `DAC ${formatter.format(date)}`;
  } catch {
    return 'DAC --:--:--';
  }
}

export function getAdjacentKey(
  keys: readonly SkillKeyItem[],
  currentId: string,
  direction: -1 | 1
): SkillKeyItem {
  const idx = keys.findIndex((k) => k.id === currentId);
  if (idx === -1) {
    return keys[0];
  }
  const nextIdx = (idx + direction + keys.length) % keys.length;
  return keys[nextIdx];
}
