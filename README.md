# 大满弘忍 · 东山法门 | Fifth Chan Patriarch Daman Hongren

> **「吾向汝说，世人生死事大，汝等终日只求福田，不求出离生死苦海；自性若迷，福何可救？」**  
> — 禅宗五祖 · 大满弘忍大师（601–674），《六祖大师法宝坛经·行由品第一》

围绕中国禅宗五祖大满弘忍大师这句千古法语打造的双语东方哲思专题网站。默认简体中文（`/`），一键切换英文（`/en/`），内含**五套独立结构与排版设计备选方案（全部可在线实时切换体验）**、严格优化的双语 **TDK / Schema.org SEO 体系**，以及面向 **Google Workspace 域名托管至 Cloudflare** 的完整落地部署配置。

---

## 核心特性

1. **默认中文 / 无缝中英双语切换**
   - 根路径 `/` 为预渲染中文默认版（`lang="zh-CN"`），`/en/` 为完整英文版（`lang="en"`）。
   - 切换语言时保留当前所选排版方案与章节锚点（`#origin`、`#exegesis`、`#growth` 等），且双向配置标准 `hreflang="zh-CN" / "en" / "x-default"`。
2. **完整六卷内容架构**
   - **卷壹 · 偈句溯源 (`#origin`)**：黄梅东山寺历史语境与由此激发的神秀 / 惠能双偈公案。
   - **卷贰 · 逐句精解 (`#exegesis`)**：四句逐层拆解、核心佛学义理释义与「只求福田 vs 明见自性」五维对照表。
   - **卷叁 · 五祖弘忍 (`#master`)**：601–674 年生平编年、东山法门创立、《最上乘论》「守本真心」心法与「农禅并重」三大革新。
   - **卷肆 · 现实意义 (`#modern`)**：数字绩优主义、功利祈福、以忙碌逃避无常、AI 时代心智主权四大当代镜鉴。
   - **卷伍 · 个人发展与悟解 (`#growth`)**：「自性为 1、福田为 0」的成长底层秩序、个人悟解四重进阶路径，以及可交互的 **「自性三问 · 内观之镜」**。
   - **卷陆 · 义理问答 (`#faq`)**：六个高频深度疑问与解答（同步生成 `FAQPage` JSON-LD）。
3. **五套真正差异化的网站排版设计方案（默认已选定「摩崖碑刻 · 拓片金石版」）**
   - **方案壹 · 摩崖碑刻 (`stele` · 当前默认主站)**：唐碑拓片玄黑底 + 36 格满版 1px 刻石碑格矩阵 + 古铜鎏金直角建筑石室。
   - **方案贰 · 东山卷轴 (`dongshan`)**：古宣纸白 + 传统竖排直书法语 + 朱砂印章 + 宋版眉批非对称双栏。
   - **方案叁 · 山门晨雾 (`mist`)**：霜白青苔 + 单轴 68ch 经行慢读脊柱 + 定制黄梅山岚水墨 SVG 分章。
   - **方案肆 · 经折对读 (`sutra`)**：檀香纸色 + 雕版四周双栏与鱼尾版心 + 左侧吸顶四句原典 / 右侧滚动注疏并行书案。
   - **方案伍 · 破迷显性 (`swiss`)**：纯白炭黑信号红瑞士美术馆海报网格 + 外露 1px 模数格线 + 黑白反转对照分屏。
   - 在线对比总览页：`/editions/`（英文：`/en/editions/`），详解见 [docs/DESIGN_OPTIONS.md](docs/DESIGN_OPTIONS.md)。
4. **严格的 TDK 与技术 SEO 规范**
   - 每页定制中英双语 `<title>`、`description`、`keywords`、`canonical`、`hreflang`、1200×630 实渲染 PNG Open Graph 社交分享卡片（`og-cover-zh.png` / `og-cover-en.png`）、Twitter Card 及 Schema.org `@graph` JSON-LD（`WebSite`、`Person`、`Quotation`、`Article`、`FAQPage`）。
   - 四套备选预览路由自动标记 `noindex, follow` 且 `canonical` 归一指向 `/` 或 `/en/`，杜绝重复内容分散权重。详见 [docs/SEO_TDK.md](docs/SEO_TDK.md)。
5. **Google Workspace 域名 → Cloudflare 部署就绪**
   - 预置 Cloudflare Workers Static Assets 配置文件 `wrangler.jsonc` 与安全缓存头 `public/_headers`，同时兼容 Cloudflare Pages、Vercel 与 GitHub Pages。
   - 内置线上可视化指南 `/deployment/`（英文：`/en/deployment/`）与完整操作手册 [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)，附切换 NS 前保护 Gmail `MX / SPF / DKIM / DMARC` 的核对清单。

---

## 快速开始

### 环境要求
- Node.js `>= 22.12.0`（见 `.node-version`）
- pnpm `>= 10`

### 本地开发与校验

```bash
# 安装依赖
pnpm install

# 启动 Astro 开发服务器
pnpm dev

# 全量校验：TypeScript/Astro 类型检查 + 静态构建 + 自动化 SEO/TDK/断链审计测试
pnpm verify

# 使用 Cloudflare Workers 本地运行时（workerd）预览生产静态构建产物
pnpm build && pnpm preview
```

### 一行代码切换默认首页版式

编辑 `src/config/site.ts` 中的 `DEFAULT_EDITION` 即可将五套方案中的任意一套设为 `/` 与 `/en/` 的默认首页：

```ts
export const DEFAULT_EDITION: EditionId = 'stele'; // 可选: 'stele' | 'dongshan' | 'mist' | 'sutra' | 'swiss'
```

### 配置您的真实域名（更新所有 TDK / Canonical / Sitemap）

复制 `.env.example` 为 `.env` 或在 Cloudflare / CI 环境变量中设置 `PUBLIC_SITE_URL`：

```bash
PUBLIC_SITE_URL=https://your-google-workspace-domain.com
```

---

## 文档目录

- [docs/DESIGN_OPTIONS.md](docs/DESIGN_OPTIONS.md) — 五套排版与视觉备选方案的深度解析
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — Google Workspace（Squarespace）域名托管至 Cloudflare 的三套合理部署方案与 Gmail 解析保护清单
- [docs/SEO_TDK.md](docs/SEO_TDK.md) — 中英双语 TDK 矩阵、Canonical/Hreflang 架构与搜索引擎收录规范
