import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';

const DIST = resolve(process.cwd(), 'dist');

const EXPECTED_HTML_FILES = [
  'index.html',
  '404.html',
  'editions/index.html',
  'editions/dongshan/index.html',
  'editions/stele/index.html',
  'editions/mist/index.html',
  'editions/sutra/index.html',
  'editions/swiss/index.html',
  'deployment/index.html',
  'en/index.html',
  'en/editions/index.html',
  'en/editions/dongshan/index.html',
  'en/editions/stele/index.html',
  'en/editions/mist/index.html',
  'en/editions/sutra/index.html',
  'en/editions/swiss/index.html',
  'en/deployment/index.html',
] as const;

const INDEXABLE_HTML_FILES = [
  'index.html',
  'en/index.html',
] as const;

const ARCHIVE_NOINDEX_FILES = [
  'editions/index.html',
  'deployment/index.html',
  'en/editions/index.html',
  'en/deployment/index.html',
] as const;

const PREVIEW_HTML_FILES = [
  'editions/dongshan/index.html',
  'editions/stele/index.html',
  'editions/mist/index.html',
  'editions/sutra/index.html',
  'editions/swiss/index.html',
  'en/editions/dongshan/index.html',
  'en/editions/stele/index.html',
  'en/editions/mist/index.html',
  'en/editions/sutra/index.html',
  'en/editions/swiss/index.html',
] as const;

function readHtml(relPath: string): { raw: string; doc: Document } {
  const full = join(DIST, relPath);
  const raw = readFileSync(full, 'utf-8');
  const dom = new JSDOM(raw);
  return { raw, doc: dom.window.document };
}

function readPngDimensions(relPath: string): { width: number; height: number } {
  const buf = readFileSync(join(DIST, relPath));
  // PNG signature check + IHDR width/height at offsets 16..24
  expect(buf.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
  };
}

describe('Built Static Site Integrity, TDK/SEO, i18n & Five Editions Audit', () => {
  it('emits every expected HTML page, crawlability endpoint, and binary asset into dist/', () => {
    for (const rel of EXPECTED_HTML_FILES) {
      expect(existsSync(join(DIST, rel)), `Missing built HTML: ${rel}`).toBe(true);
    }

    for (const asset of [
      'robots.txt',
      'sitemap.xml',
      'favicon.svg',
      'apple-touch-icon.png',
      'og-cover-zh.png',
      'og-cover-en.png',
      '_headers',
    ]) {
      expect(existsSync(join(DIST, asset)), `Missing static asset: ${asset}`).toBe(true);
    }
  });

  it('produces crisp 1200x630 Open Graph PNG cards and 180x180 touch icon', () => {
    expect(readPngDimensions('og-cover-zh.png')).toEqual({ width: 1200, height: 630 });
    expect(readPngDimensions('og-cover-en.png')).toEqual({ width: 1200, height: 630 });
    expect(readPngDimensions('apple-touch-icon.png')).toEqual({ width: 180, height: 180 });
  });

  it('sets accurate TDK, Open Graph, Twitter Cards, language tags, and single H1 across every page', () => {
    const forbiddenTokens = ['Lorem ipsum', 'TODO', 'FIXME', '[object Object]'];

    for (const rel of EXPECTED_HTML_FILES) {
      const { raw, doc } = readHtml(rel);
      const isEn = rel.startsWith('en/');
      expect(doc.documentElement.getAttribute('lang'), `${rel} html lang`).toBe(
        isEn ? 'en' : 'zh-CN',
      );

      // TDK checks
      const title = doc.querySelector('title')?.textContent?.trim() || '';
      const description =
        doc.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() || '';
      const keywords =
        doc.querySelector('meta[name="keywords"]')?.getAttribute('content')?.trim() || '';
      const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';

      expect(title.length, `${rel} title`).toBeGreaterThan(12);
      expect(description.length, `${rel} description`).toBeGreaterThan(35);
      expect(keywords.length, `${rel} keywords`).toBeGreaterThan(8);
      expect(canonical, `${rel} canonical`).toMatch(/^https?:\/\/.+\/$/);

      // Social metadata
      expect(doc.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBeTruthy();
      expect(
        doc.querySelector('meta[property="og:description"]')?.getAttribute('content'),
      ).toBeTruthy();
      expect(doc.querySelector('meta[property="og:image"]')?.getAttribute('content')).toMatch(
        /\/og-cover-(zh|en)\.png$/,
      );
      expect(doc.querySelector('meta[name="twitter:card"]')?.getAttribute('content')).toBe(
        'summary_large_image',
      );

      // Exactly one H1 per page
      const h1s = doc.querySelectorAll('h1');
      expect(h1s.length, `${rel} must contain exactly one <h1>`).toBe(1);

      // No accidental placeholder text
      for (const token of forbiddenTokens) {
        expect(raw, `${rel} should not contain "${token}"`).not.toContain(token);
      }

      // Every <img> must carry alt, width, and height
      doc.querySelectorAll('img').forEach((img) => {
        expect(img.hasAttribute('alt'), `${rel} img alt`).toBe(true);
        expect(img.hasAttribute('width'), `${rel} img width`).toBe(true);
        expect(img.hasAttribute('height'), `${rel} img height`).toBe(true);
      });
    }
  });

  it('enforces bidirectional hreflang, valid Schema.org JSON-LD, and canonical consolidation', () => {
    for (const rel of INDEXABLE_HTML_FILES) {
      const { doc } = readHtml(rel);
      expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
        'index, follow',
      );
      expect(
        doc.querySelector('link[rel="alternate"][hreflang="zh-CN"]')?.getAttribute('href'),
      ).toMatch(/^https?:\/\//);
      expect(
        doc.querySelector('link[rel="alternate"][hreflang="en"]')?.getAttribute('href'),
      ).toMatch(/^https?:\/\/.+\/en\//);
      expect(
        doc.querySelector('link[rel="alternate"][hreflang="x-default"]')?.getAttribute('href'),
      ).toMatch(/^https?:\/\//);

      const ldScript = doc.querySelector('script[type="application/ld+json"]');
      expect(ldScript, `${rel} JSON-LD script`).not.toBeNull();
      const parsed = JSON.parse(ldScript!.textContent || '{}');
      expect(parsed['@context']).toBe('https://schema.org');
    }

    // Internal design archive & deployment docs remain reachable but noindex on the public domain
    for (const rel of ARCHIVE_NOINDEX_FILES) {
      const { doc } = readHtml(rel);
      expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
        'noindex, follow',
      );
    }

    // Alternate edition previews consolidate SEO authority onto canonical / or /en/
    for (const rel of PREVIEW_HTML_FILES) {
      const { doc } = readHtml(rel);
      const isEn = rel.startsWith('en/');
      expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
        'noindex, follow',
      );
      const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
      if (isEn) {
        expect(canonical.endsWith('/en/'), `${rel} canonical`).toBe(true);
      } else {
        expect(canonical.endsWith('/en/'), `${rel} canonical should point to root /`).toBe(false);
      }
    }
  });

  it('renders five structurally distinct layout wrappers and complete required topics in zh & en', () => {
    const editionChecks = [
      { slug: 'dongshan', cls: '.edition-dongshan', marker: '.ds-vertical-text' },
      { slug: 'stele', cls: '.edition-stele', marker: '.st-matrix-grid' },
      { slug: 'mist', cls: '.edition-mist', marker: '.mountain-mist-svg' },
      { slug: 'sutra', cls: '.edition-sutra', marker: '.su-sticky-sutra' },
      { slug: 'swiss', cls: '.edition-swiss', marker: '.sw-split-contrast' },
    ] as const;

    for (const check of editionChecks) {
      for (const prefix of ['', 'en/']) {
        const rel = `${prefix}editions/${check.slug}/index.html`;
        const { raw, doc } = readHtml(rel);
        expect(doc.querySelector(check.cls), `${rel} wrapper ${check.cls}`).not.toBeNull();
        expect(doc.querySelector(check.marker), `${rel} unique feature ${check.marker}`).not.toBeNull();
        // Verify all 6 chapter anchors exist in every edition
        for (const anchor of ['origin', 'exegesis', 'master', 'modern', 'growth', 'faq']) {
          expect(doc.getElementById(anchor), `${rel} missing #${anchor}`).not.toBeNull();
        }
        // Verify core quote appears
        if (prefix === '') {
          expect(raw).toContain('自性若迷，福何可救');
          expect(raw).toContain('世人生死事大');
          expect(raw).toContain('弘忍');
        } else {
          expect(raw).toContain('fields of merit');
          expect(raw).toContain('Daman Hongren');
        }
      }
    }
  });

  it('has zero broken internal links or unresolved same-page anchor links across all HTML pages', () => {
    for (const rel of EXPECTED_HTML_FILES) {
      const { doc } = readHtml(rel);
      const links = Array.from(doc.querySelectorAll('a[href]'));
      for (const a of links) {
        const href = a.getAttribute('href') || '';
        if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')) {
          continue;
        }
        if (href.startsWith('#')) {
          const targetId = href.slice(1);
          expect(doc.getElementById(targetId), `${rel} broken hash link ${href}`).not.toBeNull();
          continue;
        }
        const cleanPath = href.split('#')[0].split('?')[0];
        if (!cleanPath.startsWith('/')) continue;
        const candidateFile =
          cleanPath === '/'
            ? join(DIST, 'index.html')
            : cleanPath.endsWith('/')
              ? join(DIST, cleanPath.slice(1), 'index.html')
              : join(DIST, cleanPath.slice(1));
        expect(existsSync(candidateFile), `${rel} broken internal link ${href} -> ${candidateFile}`).toBe(
          true,
        );
      }
    }
  });

  it('generates valid robots.txt, daman-hongren.com canonicals, and hreflang-annotated sitemap.xml', () => {
    const robots = readFileSync(join(DIST, 'robots.txt'), 'utf-8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Sitemap: https://daman-hongren.com/sitemap.xml');

    const { doc: zhHome } = readHtml('index.html');
    const { doc: enHome } = readHtml('en/index.html');
    expect(zhHome.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://daman-hongren.com/',
    );
    expect(enHome.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://daman-hongren.com/en/',
    );

    const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf-8');
    expect(sitemap).toContain('<urlset');
    expect(sitemap).toContain('hreflang="zh-CN"');
    expect(sitemap).toContain('hreflang="en"');
    expect(sitemap).toContain('hreflang="x-default"');
    expect(sitemap).toContain('<loc>https://daman-hongren.com/</loc>');
    expect(sitemap).toContain('<loc>https://daman-hongren.com/en/</loc>');
  });

  it('renders the footer contact card with mailto and copy controls in both Chinese and English editions', () => {
    for (const rel of INDEXABLE_HTML_FILES) {
      const { doc } = readHtml(rel);
      const card = doc.querySelector('footer .footer-contact-card');
      expect(card, `${rel} missing .footer-contact-card`).not.toBeNull();

      const mailLink = doc.querySelector('footer a[href="mailto:gordonhu2025@gmail.com"]');
      expect(mailLink, `${rel} missing footer mailto link`).not.toBeNull();
      expect(mailLink?.textContent).toContain('gordonhu2025@gmail.com');
      expect(mailLink?.getAttribute('translate')).toBe('no');

      const copyBtn = doc.querySelector('footer .copy-email-btn[data-copy-email="gordonhu2025@gmail.com"]');
      expect(copyBtn, `${rel} missing footer copy email button`).not.toBeNull();
    }
  });
});
