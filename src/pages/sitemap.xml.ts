import type { APIRoute } from 'astro';
import { getCanonicalUrl, SITE_META } from '../config/site';

interface SitemapEntry {
  zhPath: string;
  enPath: string;
  priority: string;
  changefreq: string;
}

const INDEXABLE_PAIRS: readonly SitemapEntry[] = [
  { zhPath: '/', enPath: '/en/', priority: '1.0', changefreq: 'monthly' },
  { zhPath: '/editions/', enPath: '/en/editions/', priority: '0.8', changefreq: 'monthly' },
  { zhPath: '/deployment/', enPath: '/en/deployment/', priority: '0.7', changefreq: 'monthly' },
];

export const GET: APIRoute = () => {
  const urls: string[] = [];

  for (const pair of INDEXABLE_PAIRS) {
    const zhLoc = getCanonicalUrl(pair.zhPath);
    const enLoc = getCanonicalUrl(pair.enPath);
    const linksXml = [
      `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zhLoc}" />`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${enLoc}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${zhLoc}" />`,
    ].join('\n');

    for (const loc of [zhLoc, enLoc]) {
      urls.push(
        [
          '  <url>',
          `    <loc>${loc}</loc>`,
          `    <lastmod>${SITE_META.modifiedDate}</lastmod>`,
          `    <changefreq>${pair.changefreq}</changefreq>`,
          `    <priority>${pair.priority}</priority>`,
          linksXml,
          '  </url>',
        ].join('\n'),
      );
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
