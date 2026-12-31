import { CampusId } from '../types';

/**
 * Configurable Showcase navigation & section label.
 * PRD Note: Final label pending sign-off ("Main Characters" vs. "Our Rockstars").
 */
export const SHOWCASE_LABEL = 'Main Characters';
export const SHOWCASE_SLUG = '/main-characters';

export const INSTITUTION_NAME = 'PW Institute of Innovation';
export const SHORT_BRAND = 'PWIOI';
export const COPYRIGHT_YEAR = 2026;
export const CONTACT_EMAIL = 'studentsuccess@pwioi.club';

export const ACTIVE_CAMPUS_STORAGE_KEY = 'pwioi_active_campus';
export const PROTOTYPE_SUBMISSIONS_KEY = 'pwioi_prototype_submissions_v1';
export const PROTOTYPE_EVENTS_KEY = 'pwioi_prototype_events_v1';
export const PROTOTYPE_GALLERY_KEY = 'pwioi_prototype_gallery_v1';
export const PROTOTYPE_AUDIT_KEY = 'pwioi_prototype_audit_v1';

export const VALID_CAMPUSES: CampusId[] = ['all', 'bengaluru', 'noida', 'pune', 'lucknow'];
export const CITY_CAMPUSES: Exclude<CampusId, 'all'>[] = ['bengaluru', 'noida', 'pune', 'lucknow'];

/**
 * Normalizes URL query parameters and legacy campus names (e.g., "Bangalore" -> "bengaluru").
 * Falls back silently to "all" on any invalid value.
 */
export function normalizeCampusId(raw: string | null | undefined): CampusId {
  if (!raw) return 'all';
  const cleaned = raw.trim().toLowerCase();
  if (cleaned === 'bangalore' || cleaned === 'blr' || cleaned === 'bengaluru') return 'bengaluru';
  if (cleaned === 'noida' || cleaned === 'noi') return 'noida';
  if (cleaned === 'pune' || cleaned === 'pnq') return 'pune';
  if (cleaned === 'lucknow' || cleaned === 'lko') return 'lucknow';
  if (cleaned === 'all' || cleaned === 'all-campuses') return 'all';
  return 'all';
}

/**
 * Strict cohort label formatter enforcing PRD Section 4.9:
 * Always displays concise apostrophe format ("Class of '27", "Class of '28", "Class of '29").
 * Rejects malformed database values (false, null, undefined, "yyyy").
 */
export function formatCohortLabel(yearOrLabel: string | number | null | undefined): string | null {
  if (yearOrLabel === null || yearOrLabel === undefined || typeof yearOrLabel === 'boolean') {
    return null;
  }
  const str = String(yearOrLabel).trim();
  if (!str || str.toLowerCase() === 'false' || str.toLowerCase() === 'null' || str.toLowerCase() === 'yyyy') {
    return null;
  }
  const fourDigitMatch = str.match(/20(\d{2})/);
  if (fourDigitMatch) {
    return `Class of '${fourDigitMatch[1]}`;
  }
  const shortMatch = str.match(/'(\d{2})/);
  if (shortMatch) {
    return `Class of '${shortMatch[1]}`;
  }
  return null;
}

/**
 * Sanitizes strings against legacy encoding artifacts (e.g., "PWIOI ‚Äì" -> "PWIOI —")
 * and raw database labels (e.g., "CLUB_EVENT" -> "Club Event").
 */
export function sanitizeDisplayLabel(value: string | null | undefined): string {
  if (!value) return '';
  return value
    .replace(/‚Äì|Ã¢â‚¬â€œ|Ã—/g, '—')
    .replace(/\batPWIOI\b/g, 'at PWIOI')
    .replace(/_/g, ' ')
    .replace(/\bCLUB EVENT\b/gi, 'Club Event')
    .trim();
}
