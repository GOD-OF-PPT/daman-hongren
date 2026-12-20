import type { Locale } from '../config/site';

export interface DeploymentScheme {
  id: 'cf-workers' | 'cf-pages' | 'static-external';
  badge: Record<Locale, string>;
  title: Record<Locale, string>;
  verdict: Record<Locale, string>;
  nsChangeRequired: Record<Locale, string>;
  apexSupport: Record<Locale, string>;
  gmailImpact: Record<Locale, string>;
  cost: Record<Locale, string>;
  summary: Record<Locale, string>;
  steps: Record<Locale, string[]>;
  pros: Record<Locale, string[]>;
  caveats: Record<Locale, string[]>;
}

export interface DnsRecordRow {
  type: string;
  host: string;
  value: string;
  priority: string;
  proxyStatus: string;
  purpose: Record<Locale, string>;
}

export const DEPLOYMENT_OVERVIEW = {
  eyebrow: {
    zh: 'Google Workspace 域名 × Cloudflare 托管架构指南',
    en: 'Google Workspace Domain × Cloudflare Hosting Blueprint',
  },
  title: {
    zh: 'Google Workspace 购买的域名，完全可以托管到 Cloudflare',
    en: 'Yes — A Domain Purchased via Google Workspace Can Be Hosted on Cloudflare',
  },
  lead: {
    zh: '通过 Google Workspace 购买域名（其底层注册商已于 2023–2024 年由 Google Domains 迁移至 Squarespace Domains，或由早期合作注册商托管）仅决定「域名注册商」与默认邮件解析，绝不锁定网站托管平台。真正决定方案选择的只有一个关键问题：您是否愿意将域名的权威 DNS（Nameservers）托管到 Cloudflare。',
    en: 'Purchasing a domain through Google Workspace (whose registrar backend migrated from Google Domains to Squarespace Domains, or an earlier partner registrar) only determines your domain registrar and initial mail records—it never locks your web hosting to Google. Choosing the right architecture hinges on one clean decision: whether you transfer authoritative DNS (Nameservers) to Cloudflare or keep DNS untouched at Squarespace.',
  },
  criticalRuleTitle: {
    zh: '最重要的一条铁律：先抄录并验证 Google Workspace 邮件记录，再切 Nameserver！',
    en: 'The Golden Rule: Replicate Google Workspace Mail DNS Records in Cloudflare BEFORE Switching Nameservers',
  },
  criticalRuleBody: {
    zh: '只要在切换 Nameservers 之前，先把 Google Workspace 的 MX、SPF、DKIM、DMARC 记录完整写入 Cloudflare DNS（并全部保持「仅 DNS / 灰色云朵」状态），切换过程即可做到 Gmail 零中断、发信不进垃圾箱。',
    en: 'When you point Nameservers from Squarespace to Cloudflare, Squarespace stops serving DNS. By copying your MX, SPF, DKIM, and DMARC records into Cloudflare first (always DNS-only / unproxied), Gmail and Google Workspace continue operating with zero downtime.',
  },
  technicalNuanceTitle: {
    zh: '容易踩坑的架构细节：Cloudflare Workers vs Cloudflare Pages 外部 DNS 差异',
    en: 'Crucial Cloudflare Distinction: Workers Custom Domains vs. Pages External CNAME',
  },
  technicalNuanceBody: {
    zh: 'Cloudflare 官方推荐新静态站点使用 Workers Static Assets（本仓库已内置 wrangler.jsonc 配置）。但需注意：Workers 原生自定义域名要求该域名的权威 DNS（NS）在 Cloudflare；若您坚持完全不改 Squarespace 的 Nameservers，则应选择 Cloudflare Pages（对 www 子域名原生支持外部 CNAME + 根域名重定向），或直接将本仓库编译产出的纯静态 dist/ 托管至 Vercel / GitHub Pages。',
    en: 'Cloudflare recommends Workers Static Assets for new static websites (this repository ships ready with wrangler.jsonc). However, Workers Custom Domains require the domain’s authoritative Nameservers to live on Cloudflare (unless using Cloudflare for SaaS). If you prefer never touching Nameservers at all, deploy the exact same build output to Cloudflare Pages (CNAME on www + Squarespace apex forwarding) or Vercel / GitHub Pages (A + CNAME records).',
  },
} as const;

export const DEPLOYMENT_SCHEMES: readonly DeploymentScheme[] = [
  {
    id: 'cf-workers',
    badge: {
      zh: '方案 A · 官方推荐主力',
      en: 'Scheme A · Recommended Primary',
    },
    title: {
      zh: 'Cloudflare DNS（切 NS）+ Cloudflare Workers Static Assets',
      en: 'Cloudflare Authoritative DNS + Cloudflare Workers Static Assets',
    },
    verdict: {
      zh: '性能最强、根域名与 www 全原生 HTTPS、免费额度极高',
      en: 'Best edge performance, native apex + www HTTPS, generous free tier',
    },
    nsChangeRequired: {
      zh: '需要（在 Squarespace 改为 Cloudflare NS）',
      en: 'Yes (set Custom Nameservers in Squarespace)',
    },
    apexSupport: {
      zh: '原生支持 example.com 与 www.example.com',
      en: 'Native support for both apex & www',
    },
    gmailImpact: {
      zh: '先导入 MX/SPF/DKIM 再切 NS，Gmail 零中断',
      en: 'Zero Gmail downtime when MX/SPF/DKIM are pre-loaded first',
    },
    cost: {
      zh: 'Cloudflare Free 计划（$0/月，全球 300+ 边缘节点）',
      en: 'Cloudflare Free Plan ($0/mo across 300+ global edge PoPs)',
    },
    summary: {
      zh: '将域名接入 Cloudflare 免费版管理 DNS，保持域名注册续费仍在 Squarespace / Google Workspace，网站直接通过本仓库自带的 wrangler.jsonc + GitHub Workers Builds 自动部署到 Cloudflare 全球边缘网络。',
      en: 'Keep domain billing and registration at Squarespace / Google Workspace, delegate DNS to Cloudflare Free, and deploy this repository automatically via Workers Builds using the included wrangler.jsonc.',
    },
    steps: {
      zh: [
        '在 Cloudflare Dashboard 添加您的域名（选择 Free 计划），系统会自动扫描现有记录。',
        '打开 Squarespace Domains → DNS 设置，逐条核对并确保所有 Google Workspace 记录（MX、SPF、DKIM、DMARC、Google 站点验证 TXT）均已完整存在于 Cloudflare DNS 中。',
        '在 Squarespace Domains → DNS → 域名服务器（Nameservers）切换为「自定义域名服务器」，填入 Cloudflare 分配的两个 NS 地址并保存（通常 10 分钟至数小时生效）。',
        '在 Cloudflare Dashboard → Workers & Pages → Create → 导入 GitHub 仓库 GOD-OF-PPT/daman-hongren，设置环境变量 PUBLIC_SITE_URL=https://您的域名，构建命令 pnpm build，部署命令 npx wrangler deploy。',
        '在 Worker 的 Settings → Domains & Routes 添加 example.com 与 www.example.com，Cloudflare 将自动签发免费 TLS 证书并开启 HTTP/3 与 Brotli 压缩。',
      ],
      en: [
        'Add your domain in the Cloudflare Dashboard (Free Plan); Cloudflare scans existing DNS records automatically.',
        'Open Squarespace Domains → DNS Settings and verify that every Google Workspace record (MX, SPF, DKIM, DMARC, verification TXT) is identically present in Cloudflare DNS.',
        'In Squarespace Domains → DNS → Nameservers, switch to Custom Nameservers and enter the two nameservers assigned by Cloudflare.',
        'In Cloudflare Dashboard → Workers & Pages → Create → Import GitHub repository GOD-OF-PPT/daman-hongren. Set env PUBLIC_SITE_URL=https://your-domain.com, build command `pnpm build`, deploy command `npx wrangler deploy`.',
        'Under Worker Settings → Domains & Routes, bind your apex domain and www subdomain for automatic TLS, HTTP/3, and global static caching.',
      ],
    },
    pros: {
      zh: [
        '符合 Cloudflare 面向新项目的 Workers Static Assets 官方最佳实践，已开启 observability 日志与追踪配置。',
        '根域名（apex）与 www 均享有完整 CDN 加速、免费 DDoS 防护、HTTP/3 与安全响应头（public/_headers）。',
        '每次 push 到 GitHub main 分支自动触发构建与预览，运维心智负担极低。',
      ],
      en: [
        'Aligned with Cloudflare’s official Workers Static Assets architecture with observability & traces enabled in wrangler.jsonc.',
        'Native apex + www routing, Universal SSL, DDoS mitigation, HTTP/3, and security headers via public/_headers.',
        'Push-to-deploy CI/CD via Cloudflare Workers Builds or the included GitHub Actions workflow.',
      ],
    },
    caveats: {
      zh: [
        '切换 NS 属于全站 DNS 托管转移，操作前务必 100% 核对旧 DNS 里的邮箱 MX / DKIM / SPF 记录。',
      ],
      en: [
        'Requires moving authoritative DNS management from Squarespace to Cloudflare—always verify mail records before switching NS.',
      ],
    },
  },
  {
    id: 'cf-pages',
    badge: {
      zh: '方案 B · 不改 NS 的 Cloudflare 方案',
      en: 'Scheme B · Cloudflare Without NS Change',
    },
    title: {
      zh: '保留 Squarespace DNS + Cloudflare Pages（CNAME 接入）',
      en: 'Keep Squarespace DNS + Cloudflare Pages (External CNAME)',
    },
    verdict: {
      zh: '完全不动 Google Workspace 邮箱解析，风险最低',
      en: 'Lowest risk to existing mail DNS — Nameservers remain untouched',
    },
    nsChangeRequired: {
      zh: '不需要（保留 Squarespace 默认 NS）',
      en: 'No (keep Squarespace default Nameservers)',
    },
    apexSupport: {
      zh: 'www 走 CNAME，根域名用 Squarespace 内置 301 转发至 https://www.',
      en: 'CNAME on www + Squarespace built-in 301 forwarding from apex to https://www.',
    },
    gmailImpact: {
      zh: '零改动、零风险（MX/SPF/DKIM 完全不动）',
      en: 'Zero changes and zero risk (MX/SPF/DKIM untouched)',
    },
    cost: {
      zh: 'Cloudflare Pages Free（$0/月，无限静态带宽）',
      en: 'Cloudflare Pages Free ($0/mo, unlimited static bandwidth)',
    },
    summary: {
      zh: '若您希望「彻底不碰 Nameservers」，可直接把本仓库（纯静态 Astro 项目，构建输出目录 dist）接入 Cloudflare Pages，仅在 Squarespace 新增一条 www CNAME 记录，并用 Squarespace 自带的域名转发把裸域跳转至 www。',
      en: 'If you want zero changes to your Nameservers, connect this static Astro repo (output directory `dist`) to Cloudflare Pages, add a single `www` CNAME in Squarespace DNS, and forward the root domain to `https://www.` via Squarespace Domain Forwarding.',
    },
    steps: {
      zh: [
        '在 Cloudflare Dashboard 创建 Pages 项目并关联 GitHub 仓库 GOD-OF-PPT/daman-hongren（构建命令 pnpm build，输出目录 dist，环境变量 PUBLIC_SITE_URL=https://www.您的域名）。',
        '在 Pages 项目 → Custom domains 中添加 www.您的域名，Cloudflare 会给出目标地址（如 daman-hongren.pages.dev）。',
        '在 Squarespace Domains → DNS 添加一条 CNAME 记录：主机 www → 目标 daman-hongren.pages.dev。',
        '在 Squarespace Domains → Website / Domain Forwarding 添加规则：将根域名 @ 永久（301）转发至 https://www.您的域名（开启 SSL）。',
      ],
      en: [
        'Create a Cloudflare Pages project linked to GOD-OF-PPT/daman-hongren (build command `pnpm build`, output directory `dist`, env `PUBLIC_SITE_URL=https://www.your-domain.com`).',
        'Add `www.your-domain.com` under Pages Custom Domains and copy the assigned `*.pages.dev` target.',
        'In Squarespace DNS, add a CNAME record pointing `www` to `daman-hongren.pages.dev`.',
        'Configure Squarespace Domain Forwarding to 301-redirect the apex `@` domain to `https://www.your-domain.com`.',
      ],
    },
    pros: {
      zh: [
        '无需改动 Nameservers，原有 Google Workspace 邮件与企业内部记录 100% 原封不动。',
        '本仓库输出的纯静态 HTML 与 public/_headers 与 Cloudflare Pages 天然兼容。',
      ],
      en: [
        'Leaves existing Google Workspace MX, SPF, and DKIM records completely untouched.',
        'Pure static `dist/` output and `public/_headers` work out-of-the-box with Cloudflare Pages.',
      ],
    },
    caveats: {
      zh: [
        '裸域（无 www）无法直接做标准 CNAME，需要依赖 Squarespace 的 301 重定向到 www，并相应将 PUBLIC_SITE_URL 设为 https://www.您的域名。',
      ],
      en: [
        'Root apex relies on a 301 redirect to `www`; set `PUBLIC_SITE_URL` to `https://www.your-domain.com` so canonicals match.',
      ],
    },
  },
  {
    id: 'static-external',
    badge: {
      zh: '方案 C · 不改 NS 的裸域直连备选',
      en: 'Scheme C · Zero-NS-Change Apex Alternative',
    },
    title: {
      zh: '保留 Squarespace DNS + Vercel / GitHub Pages（A + CNAME）',
      en: 'Keep Squarespace DNS + Vercel or GitHub Pages (A + CNAME)',
    },
    verdict: {
      zh: '无需改 NS 即可直连根域名（apex），全静态零厂商锁定',
      en: 'Direct apex hosting without changing Nameservers; zero vendor lock-in',
    },
    nsChangeRequired: {
      zh: '不需要（仅添加 A 与 CNAME 记录）',
      en: 'No (only add standard A & CNAME records)',
    },
    apexSupport: {
      zh: '原生支持（通过固定 A 记录直指托管平台边缘 IP）',
      en: 'Native apex support via platform anycast A records',
    },
    gmailImpact: {
      zh: '零改动、零风险',
      en: 'Zero changes, zero impact on Gmail',
    },
    cost: {
      zh: 'Vercel Hobby / GitHub Pages 免费（$0/月）',
      en: 'Free on Vercel Hobby or GitHub Pages ($0/mo)',
    },
    summary: {
      zh: '由于本站点编译为完全自包含的静态 HTML/CSS/JS（不依赖任何专有服务端运行时），如果您既不想切换 Cloudflare NS，又希望直接用裸域（无 www）访问，Vercel 或 GitHub Pages 只需在 Squarespace 添加标准 A 记录和 CNAME 即可上线。',
      en: 'Because this Astro project compiles to 100% self-contained static files with zero runtime lock-in, you can also deploy to Vercel or GitHub Pages by adding standard anycast A records for `@` and a CNAME for `www` inside Squarespace DNS.',
    },
    steps: {
      zh: [
        '在 Vercel 导入 GitHub 仓库 GOD-OF-PPT/daman-hongren（自动识别 Astro，构建输出 dist，填入 PUBLIC_SITE_URL），或在 GitHub 仓库 Settings → Pages 启用 GitHub Actions 静态发布。',
        '按平台提示在 Squarespace DNS 添加根域名 @ 的 A 记录（如 Vercel 的 76.76.21.21 或 GitHub Pages 的 4 条 anycast IP）及 www 的 CNAME 记录。',
        '等待 DNS 生效并自动签发 Let’s Encrypt HTTPS 证书，Google Workspace 邮箱无需任何变更。',
      ],
      en: [
        'Import GOD-OF-PPT/daman-hongren into Vercel (auto-detects Astro, set `PUBLIC_SITE_URL`) or enable GitHub Pages via Actions.',
        'Add the platform’s anycast `A` record(s) for `@` and `CNAME` for `www` in Squarespace DNS.',
        'Wait for automatic TLS certificate issuance—your Google Workspace mail stays untouched.',
      ],
    },
    pros: {
      zh: [
        '免切 NS 即可直连裸域，迁移成本接近于零。',
        '与 Cloudflare 方案共享同一份源码与测试流程，未来随时可无痛切换回 Cloudflare。',
      ],
      en: [
        'Supports apex domains without touching Nameservers.',
        'Uses the identical codebase—easy to migrate to Cloudflare at any future point.',
      ],
    },
    caveats: {
      zh: [
        '无法直接享有 Cloudflare 边缘 WAF、Turnstile、Workers 扩展能力与全球统一 DNS 管控。',
      ],
      en: [
        'Does not include Cloudflare’s unified WAF, edge rules, or Workers extensibility unless proxied later.',
      ],
    },
  },
];

export const GOOGLE_WORKSPACE_DNS_CHECKLIST: readonly DnsRecordRow[] = [
  {
    type: 'MX',
    host: '@',
    value: 'smtp.google.com',
    priority: '1',
    proxyStatus: 'DNS Only',
    purpose: {
      zh: 'Google Workspace 新版标准单条收信 MX 记录（若您的旧账号使用 5 条 aspmx.l.google.com 系列，请按旧账号原样完整复制 5 条）',
      en: 'Modern single Google Workspace MX record (if your account uses the 5 legacy aspmx.l.google.com records, copy all 5 verbatim instead)',
    },
  },
  {
    type: 'TXT',
    host: '@',
    value: 'v=spf1 include:_spf.google.com ~all',
    priority: '—',
    proxyStatus: 'DNS Only',
    purpose: {
      zh: 'SPF 发信授权记录，防止 Gmail 发出邮件被收件方误判为垃圾邮件',
      en: 'SPF sender authorization preventing outbound Gmail messages from landing in spam',
    },
  },
  {
    type: 'TXT',
    host: 'google._domainkey',
    value: 'v=DKIM1; k=rsa; p=<从 Google Admin 控制台复制的公钥>',
    priority: '—',
    proxyStatus: 'DNS Only',
    purpose: {
      zh: 'DKIM 邮件数字签名验证（在 Google Admin → Apps → Gmail → Authenticate email 查看）',
      en: 'DKIM cryptographic email signature (retrieve your exact key from Google Admin → Gmail → Authenticate email)',
    },
  },
  {
    type: 'TXT',
    host: '_dmarc',
    value: 'v=DMARC1; p=quarantine; rua=mailto:postmaster@yourdomain.com',
    priority: '—',
    proxyStatus: 'DNS Only',
    purpose: {
      zh: 'DMARC 域名反伪造策略（若原 DNS 已有，请原样保留）',
      en: 'DMARC anti-spoofing policy (preserve your existing policy string if already configured)',
    },
  },
  {
    type: 'TXT',
    host: '@',
    value: 'google-site-verification=<您的验证令牌>',
    priority: '—',
    proxyStatus: 'DNS Only',
    purpose: {
      zh: 'Google Workspace / Google Search Console 所有权验证记录，切换 DNS 时请保留',
      en: 'Google Workspace & Search Console ownership verification token—keep intact during DNS migration',
    },
  },
];
