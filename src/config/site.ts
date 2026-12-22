export type Locale = 'zh' | 'en';

export type EditionId = 'dongshan' | 'stele' | 'mist' | 'sutra' | 'swiss';

/**
 * Single switch to promote ANY of the five design & typographic editions
 * to the canonical root homepage (`/` and `/en/`).
 * Options: 'dongshan' | 'stele' | 'mist' | 'sutra' | 'swiss'
 */
export const DEFAULT_EDITION: EditionId = 'stele';

export const EDITION_ORDER: readonly EditionId[] = [
  'stele',
  'dongshan',
  'mist',
  'sutra',
  'swiss',
] as const;

export const SITE_URL = (
  import.meta.env.PUBLIC_SITE_URL || 'https://daman-hongren.com'
).replace(/\/+$/, '');

/**
 * Optional subpath prefix (e.g. '/daman-hongren' for GitHub Pages previews).
 * Empty string by default so custom domains & Cloudflare Workers serve at root '/'.
 */
export const BASE_PATH = (
  import.meta.env.PUBLIC_BASE_PATH || ''
).replace(/\/+$/, '');

export const SITE_META = {
  repoUrl: 'https://github.com/GOD-OF-PPT/daman-hongren',
  contactEmail: 'gordonhu2025@gmail.com',
  brandZh: '大满弘忍 · 东山法门',
  brandEn: 'Daman Hongren · East Mountain',
  sealTextZh: '东山法门',
  sealTextEn: '大满弘忍',
  publishedDate: '2026-12-20',
  modifiedDate: '2026-12-20',
} as const;

export function getHtmlLang(locale: Locale): string {
  return locale === 'zh' ? 'zh-CN' : 'en';
}

export function getLocalePrefix(locale: Locale): string {
  return locale === 'zh' ? '' : '/en';
}

export function stripBase(pathname: string): string {
  if (!BASE_PATH) return pathname;
  if (pathname === BASE_PATH || pathname === `${BASE_PATH}/`) return '/';
  if (pathname.startsWith(`${BASE_PATH}/`)) return pathname.slice(BASE_PATH.length);
  return pathname;
}

export function withBase(pathname: string): string {
  if (!pathname) return BASE_PATH ? `${BASE_PATH}/` : '/';
  if (pathname.startsWith('http://') || pathname.startsWith('https://') || pathname.startsWith('#')) {
    return pathname;
  }
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (!BASE_PATH) return normalized;
  if (normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`)) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}

export function normalizeTrailingSlash(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

export function getCanonicalUrl(pathname: string): string {
  const normalized = withBase(normalizeTrailingSlash(stripBase(pathname)));
  return `${SITE_URL}${normalized}`;
}

/**
 * Returns the route href for a specific edition.
 * If `editionId === DEFAULT_EDITION`, links to the canonical root `/` or `/en/`.
 * Otherwise links to `/editions/<editionId>/` or `/en/editions/<editionId>/`.
 */
export function getEditionHref(
  editionId: EditionId,
  locale: Locale,
  forcePreviewRoute = false,
): string {
  const prefix = getLocalePrefix(locale);
  if (!forcePreviewRoute && editionId === DEFAULT_EDITION) {
    return withBase(prefix === '' ? '/' : `${prefix}/`);
  }
  return withBase(`${prefix}/editions/${editionId}/`);
}

/**
 * Maps any current route cleanly between default Chinese (`/`) and English (`/en/`).
 */
export function getSwitchLocaleHref(currentPath: string, targetLocale: Locale): string {
  const normalized = normalizeTrailingSlash(stripBase(currentPath));
  const stripped =
    normalized === '/en/'
      ? '/'
      : normalized.startsWith('/en/')
        ? normalized.slice(3)
        : normalized;

  if (targetLocale === 'zh') {
    return withBase(stripped);
  }
  return withBase(stripped === '/' ? '/en/' : `/en${stripped}`);
}

export function getHomeHref(locale: Locale): string {
  return withBase(locale === 'zh' ? '/' : '/en/');
}

export function getEditionsGalleryHref(locale: Locale): string {
  return withBase(locale === 'zh' ? '/editions/' : '/en/editions/');
}

export function getDeploymentHref(locale: Locale): string {
  return withBase(locale === 'zh' ? '/deployment/' : '/en/deployment/');
}
