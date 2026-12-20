export type Locale = 'zh' | 'en';

export type EditionId = 'dongshan' | 'stele' | 'mist' | 'sutra' | 'swiss';

/**
 * Single switch to promote ANY of the five design & typographic editions
 * to the canonical root homepage (`/` and `/en/`).
 * Options: 'dongshan' | 'stele' | 'mist' | 'sutra' | 'swiss'
 */
export const DEFAULT_EDITION: EditionId = 'dongshan';

export const EDITION_ORDER: readonly EditionId[] = [
  'dongshan',
  'stele',
  'mist',
  'sutra',
  'swiss',
] as const;

export const SITE_URL = (
  import.meta.env.PUBLIC_SITE_URL || 'https://daman-hongren.org'
).replace(/\/+$/, '');

export const SITE_META = {
  repoUrl: 'https://github.com/GOD-OF-PPT/daman-hongren',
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

export function normalizeTrailingSlash(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

export function getCanonicalUrl(pathname: string): string {
  const normalized = normalizeTrailingSlash(pathname);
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
    return prefix === '' ? '/' : `${prefix}/`;
  }
  return `${prefix}/editions/${editionId}/`;
}

/**
 * Maps any current route cleanly between default Chinese (`/`) and English (`/en/`).
 */
export function getSwitchLocaleHref(currentPath: string, targetLocale: Locale): string {
  const normalized = normalizeTrailingSlash(currentPath);
  const stripped =
    normalized === '/en/'
      ? '/'
      : normalized.startsWith('/en/')
        ? normalized.slice(3)
        : normalized;

  if (targetLocale === 'zh') {
    return stripped;
  }
  return stripped === '/' ? '/en/' : `/en${stripped}`;
}

export function getHomeHref(locale: Locale): string {
  return locale === 'zh' ? '/' : '/en/';
}

export function getEditionsGalleryHref(locale: Locale): string {
  return locale === 'zh' ? '/editions/' : '/en/editions/';
}

export function getDeploymentHref(locale: Locale): string {
  return locale === 'zh' ? '/deployment/' : '/en/deployment/';
}
