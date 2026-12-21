import {
  getCanonicalUrl,
  getDeploymentHref,
  getEditionsGalleryHref,
  getHomeHref,
  SITE_META,
  SITE_URL,
  withBase,
  type EditionId,
  type Locale,
} from '../config/site';
import { SITE_CONTENT } from './content';
import { EDITIONS } from './editions';

export interface PageSeoMeta {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  robots: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  alternates?: {
    zhPath: string;
    enPath: string;
    xDefaultPath: string;
  };
  jsonLd?: Record<string, unknown>;
}

function buildHomeJsonLd(locale: Locale, canonicalUrl: string): Record<string, unknown> {
  const content = SITE_CONTENT[locale];
  const isZh = locale === 'zh';

  const rootUrl = getCanonicalUrl('/');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${rootUrl}#website`,
        url: rootUrl,
        name: isZh ? SITE_META.brandZh : SITE_META.brandEn,
        inLanguage: isZh ? 'zh-CN' : 'en',
        description: isZh
          ? '围绕禅宗五祖大满弘忍大师《六祖坛经》核心法语展开的双语哲学与个人悟解专题站。'
          : 'Bilingual philosophical monograph on Fifth Chan Patriarch Daman Hongren’s admonition in the Platform Sutra.',
      },
      {
        '@type': 'Person',
        '@id': `${rootUrl}#daman-hongren`,
        name: isZh ? '大满弘忍（禅宗五祖）' : 'Daman Hongren (Fifth Patriarch of Chan)',
        alternateName: ['弘忍大师', '五祖弘忍', '大满禅师', 'Daman Hongren', 'Master Hongren'],
        birthDate: '0601',
        deathDate: '0674',
        birthPlace: isZh ? '唐代蕲州黄梅（今湖北黄梅）' : 'Huangmei, Hubei, China',
        description: isZh
          ? '中国禅宗第五代祖师，开创黄梅东山法门，倡导农禅并重与守本真心，著有《最上乘论》，传衣钵于六祖惠能。'
          : 'Fifth Patriarch of Chinese Chan Buddhism, founder of the East Mountain Teaching (Dongshan Famen), author of the Treatise on the Essentials of Cultivating the Mind, and teacher of Sixth Patriarch Huineng.',
      },
      {
        '@type': 'Quotation',
        '@id': `${canonicalUrl}#admonition`,
        text: content.hero.fullQuote,
        inLanguage: isZh ? 'zh-CN' : 'en',
        creator: { '@id': `${rootUrl}#daman-hongren` },
        isBasedOn: {
          '@type': 'Book',
          name: isZh ? '六祖大师法宝坛经·行由品第一' : 'The Platform Sutra of the Sixth Patriarch (Chapter 1)',
        },
      },
      {
        '@type': 'Article',
        '@id': `${canonicalUrl}#article`,
        mainEntityOfPage: { '@id': canonicalUrl },
        headline: isZh
          ? '自性若迷，福何可救？——五祖弘忍大师偈句精解、现实意义与个人悟解'
          : 'If Self-Nature Is Deluded, How Can Blessings Save You? — Master Daman Hongren’s Teaching & Personal Awakening',
        description: isZh
          ? '深入解析五祖大满弘忍大师「世人生死事大，汝等终日只求福田，不求出离生死苦海；自性若迷，福何可救？」的典籍溯源、逐句义理、东山法门历史、当代社会镜鉴与个人发展悟解之道。'
          : 'Comprehensive bilingual exegesis of Fifth Patriarch Daman Hongren’s pivotal admonition on fields of merit, birth and death, East Mountain Zen, modern relevance, and personal development.',
        inLanguage: isZh ? 'zh-CN' : 'en',
        datePublished: SITE_META.publishedDate,
        dateModified: SITE_META.modifiedDate,
        image: `${SITE_URL}${withBase(isZh ? '/og-cover-zh.png' : '/og-cover-en.png')}`,
        about: { '@id': `${rootUrl}#daman-hongren` },
        author: {
          '@type': 'Organization',
          name: isZh ? SITE_META.brandZh : SITE_META.brandEn,
        },
        publisher: {
          '@type': 'Organization',
          name: isZh ? SITE_META.brandZh : SITE_META.brandEn,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: content.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function getHomeSeo(locale: Locale): PageSeoMeta {
  const isZh = locale === 'zh';
  const canonicalPath = getHomeHref(locale);
  const canonicalUrl = getCanonicalUrl(canonicalPath);

  return {
    title: isZh
      ? '自性若迷，福何可救？——五祖弘忍大师偈句精解、现代启示与自性觉醒'
      : 'If Self-Nature Is Deluded, How Can Blessings Save You? — Master Daman Hongren',
    description: isZh
      ? '深入解读禅宗五祖大满弘忍大师于《六祖坛经》中的警世法语：「世人生死事大，汝等终日只求福田，不求出离生死苦海；自性若迷，福何可救？」涵盖偈句溯源、逐句义理、东山法门介绍、当代现实意义与个人发展悟解指南。'
      : 'An authoritative bilingual study of Fifth Chan Patriarch Daman Hongren’s admonition in the Platform Sutra: clause-by-clause exegesis, East Mountain Zen history, modern relevance, and a four-stage framework for personal development and awakening.',
    keywords: isZh
      ? '五祖弘忍,大满弘忍,自性若迷福何可救,世人生死事大,汝等终日只求福田,六祖坛经行由品,东山法门,最上乘论,守本真心,福田与自性,禅宗智慧,个人发展与悟解'
      : 'Daman Hongren,Fifth Patriarch of Chan,Platform Sutra,Fields of Merit,Self-Nature,East Mountain Teaching,Zen Philosophy,Personal Development,Awakening,Birth and Death',
    canonicalPath,
    robots: 'index, follow',
    ogType: 'article',
    ogImage: isZh ? '/og-cover-zh.png' : '/og-cover-en.png',
    ogImageAlt: isZh
      ? '五祖大满弘忍大师法语：自性若迷，福何可救？'
      : 'Fifth Chan Patriarch Daman Hongren: If Self-Nature Is Deluded, How Can Blessings Save You?',
    alternates: {
      zhPath: '/',
      enPath: '/en/',
      xDefaultPath: '/',
    },
    jsonLd: buildHomeJsonLd(locale, canonicalUrl),
  };
}

export function getEditionPreviewSeo(locale: Locale, editionId: EditionId): PageSeoMeta {
  const isZh = locale === 'zh';
  const spec = EDITIONS[editionId];
  const canonicalPath = getHomeHref(locale); // Consolidate SEO authority onto canonical `/` or `/en/`

  return {
    title: isZh
      ? `${spec.name.zh}｜自性若迷，福何可救？——五祖弘忍大师专题`
      : `${spec.name.en} | Master Daman Hongren — If Self-Nature Is Deluded`,
    description: isZh
      ? `正在以「${spec.name.zh}」（${spec.subtitle.zh}）排版方案品读五祖大满弘忍大师法语精解、东山法门史略、现实启示与个人悟解之道。`
      : `Previewing Master Daman Hongren’s bilingual philosophical monograph in the ${spec.name.en} layout (${spec.subtitle.en}).`,
    keywords: isZh
      ? `五祖弘忍,排版设计,${spec.shortName.zh},东方美学网页设计,自性若迷福何可救`
      : `Daman Hongren,Editorial Web Design,${spec.shortName.en},Zen Typography,Platform Sutra`,
    canonicalPath,
    // Prevent duplicate-content dilution across the 5 layout previews while keeping all links crawlable
    robots: 'noindex, follow',
    ogType: 'article',
    ogImage: isZh ? '/og-cover-zh.png' : '/og-cover-en.png',
    ogImageAlt: isZh ? spec.name.zh : spec.name.en,
    alternates: {
      zhPath: `/editions/${editionId}/`,
      enPath: `/en/editions/${editionId}/`,
      xDefaultPath: `/editions/${editionId}/`,
    },
  };
}

export function getEditionsGallerySeo(locale: Locale): PageSeoMeta {
  const isZh = locale === 'zh';
  const canonicalPath = getEditionsGalleryHref(locale);
  const canonicalUrl = getCanonicalUrl(canonicalPath);

  return {
    title: isZh
      ? '五式东方排版设计备选方案｜大满弘忍 · 东山法门设计工坊'
      : 'Five Typographic & Spatial Design Editions | Daman Hongren Design Atelier',
    description: isZh
      ? '对比并在线实时体验五套风格迥异的网站排版设计方案：东山卷轴博物志、摩崖碑刻拓片黑底、山门晨雾散文志、经折对读雕版书案与破迷显性先锋瑞士网格海报。'
      : 'Compare and preview five distinct typographic and spatial design architectures live: East Mountain Scroll, Tang Stone Stele, Morning Mist Zine, Concertina Sutra Desk, and Swiss Exhibition Grid.',
    keywords: isZh
      ? '网站设计排版方案,五套备选设计,东方美学排版,禅意网页设计,竖排网页排版,五祖弘忍网站设计'
      : 'Web Design Alternatives,Eastern Editorial Typography,Zen Website Design,Swiss Grid,Chinese Vertical Typography',
    canonicalPath,
    robots: 'noindex, follow',
    ogType: 'website',
    ogImage: isZh ? '/og-cover-zh.png' : '/og-cover-en.png',
    ogImageAlt: isZh ? '五式东方排版设计方案总览' : 'Five Typographic Design Editions Overview',
    alternates: {
      zhPath: '/editions/',
      enPath: '/en/editions/',
      xDefaultPath: '/editions/',
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#editions`,
      url: canonicalUrl,
      name: isZh ? '五式排版设计备选方案' : 'Five Design & Typographic Editions',
      inLanguage: isZh ? 'zh-CN' : 'en',
      description: isZh
        ? '围绕五祖弘忍大师专题网站打造的五套独立结构与排版设计方案。'
        : 'Five independent structural and typographic editions crafted for the Daman Hongren philosophical site.',
    },
  };
}

export function getDeploymentSeo(locale: Locale): PageSeoMeta {
  const isZh = locale === 'zh';
  const canonicalPath = getDeploymentHref(locale);
  const canonicalUrl = getCanonicalUrl(canonicalPath);

  return {
    title: isZh
      ? 'Google Workspace 域名托管 Cloudflare 部署架构指南｜大满弘忍专题站'
      : 'Deploying a Google Workspace Domain on Cloudflare | Architecture Blueprint',
    description: isZh
      ? '详解通过 Google Workspace（Squarespace）购买的域名如何零中断托管至 Cloudflare Workers Static Assets 或 Cloudflare Pages，附完整 Gmail MX/SPF/DKIM/DMARC 保护清单与零改 NS 备选方案。'
      : 'Complete operational blueprint for hosting a Google Workspace (Squarespace) domain on Cloudflare Workers Static Assets, Cloudflare Pages, or Vercel while keeping Gmail MX/SPF/DKIM records 100% intact.',
    keywords: isZh
      ? 'Google Workspace域名托管Cloudflare,Squarespace域名修改NS,保留Gmail MX记录,Cloudflare Workers静态部署,Cloudflare Pages CNAME,静态网站部署方案'
      : 'Google Workspace Domain Cloudflare,Squarespace Nameservers Cloudflare,Keep Gmail MX Records,Cloudflare Workers Static Assets,Cloudflare Pages CNAME',
    canonicalPath,
    robots: 'noindex, follow',
    ogType: 'article',
    ogImage: isZh ? '/og-cover-zh.png' : '/og-cover-en.png',
    ogImageAlt: isZh ? 'Google Workspace 域名托管至 Cloudflare 部署方案' : 'Google Workspace to Cloudflare Deployment Guide',
    alternates: {
      zhPath: '/deployment/',
      enPath: '/en/deployment/',
      xDefaultPath: '/deployment/',
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      '@id': `${canonicalUrl}#deployment`,
      url: canonicalUrl,
      headline: isZh
        ? 'Google Workspace 购买的域名托管到 Cloudflare 完整部署架构方案'
        : 'Hosting a Google Workspace Domain on Cloudflare: Three Production Deployment Architectures',
      inLanguage: isZh ? 'zh-CN' : 'en',
      datePublished: SITE_META.publishedDate,
      dateModified: SITE_META.modifiedDate,
    },
  };
}

export function getNotFoundSeo(locale: Locale): PageSeoMeta {
  const isZh = locale === 'zh';
  return {
    title: isZh ? '迷途亦是归途（404）｜大满弘忍 · 东山法门' : 'Page Not Found (404) | Daman Hongren',
    description: isZh
      ? '您访问的页面不存在，欢迎返回五祖弘忍大师法语专题首页或浏览五式排版方案。'
      : 'The requested path does not exist. Return to Master Daman Hongren’s bilingual monograph or explore the five typographic editions.',
    keywords: isZh ? '404,五祖弘忍,东山法门' : '404,Daman Hongren,East Mountain',
    canonicalPath: '/404/',
    robots: 'noindex, follow',
    ogType: 'website',
    ogImage: isZh ? '/og-cover-zh.png' : '/og-cover-en.png',
    ogImageAlt: '404',
  };
}
