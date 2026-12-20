# TDK 与技术 SEO 规范说明（SEO & Structured Data）

本网站默认提供简体中文（`zh-CN`）并支持切换英文（`en`），同时内置五套可实时预览的排版方案。为确保在 Google、Baidu、Bing 及微信 / X / LinkedIn 社交分享中均获得最优展现，且绝不因五套排版预览导致重复内容降权，站点实现了以下完整 SEO 架构。

---

## 1. 核心页面中英双语 TDK 矩阵

| 路由 | 语言 | Title (`<title>`) | Description (`meta[name="description"]`) | Robots & Canonical 策略 |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `zh-CN` | `自性若迷，福何可救？——五祖弘忍大师偈句精解、现代启示与自性觉醒`（35 字） | 涵盖原典法语、偈句溯源、逐句义理、东山法门、当代现实意义与个人悟解（105 字） | `index, follow` · Canonical 指向 `/` |
| `/en/` | `en` | `If Self-Nature Is Deluded, How Can Blessings Save You? — Master Daman Hongren` | Authoritative bilingual study of Fifth Chan Patriarch Daman Hongren’s Platform Sutra admonition | `index, follow` · Canonical 指向 `/en/` |
| `/editions/` | `zh-CN` | `五式东方排版设计备选方案｜大满弘忍 · 东山法门设计工坊` | 对比并实时体验五套风格迥异的东方哲思网站排版设计方案 | `index, follow` · Canonical 指向 `/editions/` |
| `/en/editions/` | `en` | `Five Typographic & Spatial Design Editions \| Daman Hongren Design Atelier` | Compare and preview five distinct typographic and spatial design architectures live | `index, follow` · Canonical 指向 `/en/editions/` |
| `/deployment/` | `zh-CN` | `Google Workspace 域名托管 Cloudflare 部署架构指南｜大满弘忍专题站` | 详解 Google Workspace（Squarespace）域名托管至 Cloudflare 与 Gmail MX/SPF/DKIM 保护清单 | `index, follow` · Canonical 指向 `/deployment/` |
| `/en/deployment/` | `en` | `Deploying a Google Workspace Domain on Cloudflare \| Architecture Blueprint` | Complete blueprint for hosting a Google Workspace domain on Cloudflare while preserving Gmail DNS | `index, follow` · Canonical 指向 `/en/deployment/` |
| `/editions/<slug>/` & `/en/editions/<slug>/` | `zh-CN` / `en` | 带有对应版式名称的定制标题 | 说明当前预览的排版方案 | **`noindex, follow` + Canonical 统一指向 `/` 或 `/en/`**（防止 5 套版式稀释主站权重） |

---

## 2. 国际化（`hreflang`）与规范链接

- 所有可索引页面双向声明：
  - `<link rel="alternate" hreflang="zh-CN" href="https://<domain>/..." />`
  - `<link rel="alternate" hreflang="en" href="https://<domain>/en/..." />`
  - `<link rel="alternate" hreflang="x-default" href="https://<domain>/..." />`（默认指向中文版）
- `/sitemap.xml` 由 `src/pages/sitemap.xml.ts` 动态生成，内嵌完整的 `xhtml:link rel="alternate" hreflang` 映射，仅收录核心可索引页面（不含 `noindex` 版式预览页）。
- `/robots.txt` 由 `src/pages/robots.txt.ts` 动态生成，自动拼接 `PUBLIC_SITE_URL` 指向正确的 `Sitemap` 地址。

---

## 3. 结构化数据（Schema.org JSON-LD）与社交卡片

- 首页 `/` 与 `/en/` 注入复合 `@graph` JSON-LD：
  - `WebSite`
  - `Person`（大满弘忍 · 601–674 CE）
  - `Quotation`（原典法语及《六祖坛经·行由品第一》出处）
  - `Article`（含发布/修改日期与 1200×630 封面图）
  - `FAQPage`（收录六个核心问答，助力搜索引擎富媒体摘要展示）
- 社交分享封面图采用 `scripts/generate-assets.py` 生成的真实 **1200×630 PNG**（`public/og-cover-zh.png` 与 `public/og-cover-en.png`），兼容微信、X/Twitter、LinkedIn、Slack、Telegram 抓取规范。

---

## 4. 上线前域名替换清单

1. 在 Cloudflare Workers Builds / Pages / CI 环境变量中配置 `PUBLIC_SITE_URL=https://您的真实域名`（末尾不带斜杠）。
2. 重新构建后检查 `dist/sitemap.xml`、`dist/robots.txt` 与首页 `<link rel="canonical">`，确认均已替换为真实域名。
3. 将 `https://您的真实域名/sitemap.xml` 提交至 Google Search Console 与百度搜索资源平台。
