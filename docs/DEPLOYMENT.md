# Google Workspace 域名托管至 Cloudflare 部署架构指南

## 核心结论：完全可以托管到 Cloudflare！

通过 **Google Workspace** 购买的域名（其底层域名注册商已于 2023–2024 年由 Google Domains 迁移至 **Squarespace Domains**，部分早期账号可能在 Enom / GoDaddy 等合作注册商）仅决定「域名注册与续费管理方」以及初始邮箱 DNS，**不会限制您的网站必须托管在 Google 生态内**。

本网站为 Astro 纯静态预渲染架构（构建输出为完全自包含的 `dist/` 目录，无服务端数据库依赖），提供以下 **三套生产级部署方案**，可根据您是否愿意迁移权威 DNS（Nameservers）灵活选用：

---

## 三套部署方案决策矩阵

| 维度 | 方案 A（官方主力推荐）：Cloudflare DNS + Cloudflare Workers Static Assets | 方案 B（不改 NS 的 Cloudflare 方案）：保留 Squarespace DNS + Cloudflare Pages | 方案 C（不改 NS 裸域直连备选）：保留 Squarespace DNS + Vercel / GitHub Pages |
| :--- | :--- | :--- | :--- |
| **是否修改 Nameservers** | 需要（在 Squarespace 改为 Cloudflare 分配的 2 个 NS） | **不需要**（保持 Squarespace 默认 NS） | **不需要**（仅新增 A 与 CNAME 记录） |
| **根域名（Apex `domain.com`）** | 原生支持 `domain.com` 与 `www.domain.com` | `www` 走 CNAME，裸域用 Squarespace 内置 301 转发至 `https://www.` | 原生支持（通过托管商固定 Anycast A 记录） |
| **Google Workspace Gmail 影响** | **零中断**（前提：先在 Cloudflare 复制好 MX/SPF/DKIM/DMARC 再切 NS） | **零改动、零风险**（原有邮箱记录完全不动） | **零改动、零风险**（原有邮箱记录完全不动） |
| **安全/性能特性** | 全球 300+ 节点 CDN、免费 Universal SSL、HTTP/3、DDoS 防护、Workers Observability 日志追踪 | 无限静态带宽 CDN、免费 SSL、`public/_headers` 原生支持 | 免费自动 SSL、Git 自动部署 |
| **费用** | `$0 / 月`（Cloudflare Free） | `$0 / 月`（Cloudflare Pages Free） | `$0 / 月`（Vercel Hobby / GitHub Pages） |

> **关键架构说明（避坑必读）：**
> Cloudflare 官方推荐新项目使用 **Workers Static Assets**（本仓库已内置 `wrangler.jsonc`）。但 **Cloudflare Workers 原生自定义域名要求该域名的权威 DNS（NS）托管在 Cloudflare**（否则需额外配置 Cloudflare for SaaS）。因此：
> - 若愿意切换 NS → 直接选 **方案 A（最优解）**；
> - 若坚持不改 NS 又想用 Cloudflare → 选 **方案 B（Cloudflare Pages CNAME）**；
> - 若坚持不改 NS 且必须裸域直连 → 选 **方案 C（Vercel / GitHub Pages）**。

---

## 方案 A 详细操作步骤（推荐：Cloudflare Workers Static Assets）

### 第一步：在 Cloudflare 添加站点并先完整复制 Google Workspace 邮件记录

> ⚠️ **铁律：务必在修改 Squarespace Nameservers 之前，确认所有邮件记录已存在于 Cloudflare DNS 且 Proxy 状态为「仅 DNS / 灰色云朵」！**

1. 登录 Cloudflare Dashboard，点击 **Add a domain**，输入您的域名，选择 **Free** 计划。
2. 打开 Squarespace Domains（从 Google Admin 控制台 → 账号 → 域名 → 管理域名跳转）→ **DNS 设置**，核对以下记录并确保它们在 Cloudflare DNS 中一字不差：

| Type | Name / Host | Value / Target | Priority | Proxy Status | 说明 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `MX` | `@` | `smtp.google.com` | `1` | DNS Only | Google Workspace 新版单条 MX（若旧账号使用 5 条 `aspmx.l.google.com` 系列，请完整复制全部 5 条） |
| `TXT` | `@` | `v=spf1 include:_spf.google.com ~all` | — | DNS Only | SPF 发信授权，防止外发 Gmail 进垃圾箱 |
| `TXT` | `google._domainkey` | `v=DKIM1; k=rsa; p=<公钥>` | — | DNS Only | 从 Google Admin → Gmail → Authenticate email 获取 |
| `TXT` | `_dmarc` | `v=DMARC1; p=quarantine; ...` | — | DNS Only | 若原有 DMARC 记录，按原样保留 |
| `TXT` | `@` | `google-site-verification=...` | — | DNS Only | 保留 Google Workspace / Search Console 验证记录 |

### 第二步：在 Squarespace 切换自定义 Nameservers

1. 进入 Squarespace Domains → 选中域名 → **DNS** → **Domain Nameservers（域名服务器）**。
2. 选择 **Use custom nameservers（使用自定义域名服务器）**，填入 Cloudflare 提供的两个 NS（如 `xxx.ns.cloudflare.com`、`yyy.ns.cloudflare.com`）并保存。
3. 等待 Cloudflare 提示域名状态变为 **Active**（通常 10 分钟至数小时），随后互发一封测试邮件确认 Gmail 收发完全正常。

### 第三步：连接 GitHub 仓库自动部署至 Cloudflare Workers

本仓库已按 Cloudflare Workers 最佳实践预置 `wrangler.jsonc`：
- `assets.directory`: `./dist`
- `assets.not_found_handling`: `"404-page"`（自动返回优雅的双语 `404.html` 与 `404` 状态码）
- `assets.html_handling`: `"auto-trailing-slash"`
- `observability.enabled`: `true` 与 `observability.traces.enabled`: `true`

部署方式（二选一）：
- **方式 1（推荐 · Cloudflare Workers Builds 自动集成）**：
  1. 在 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Import a repository**，选中 `GOD-OF-PPT/daman-hongren`。
  2. 设置环境变量：`PUBLIC_SITE_URL=https://您的域名`
  3. Build command：`pnpm build`；Deploy command：`npx wrangler deploy`
  4. 部署完成后，在 Worker 的 **Settings → Domains & Routes** 中绑定 `您的域名` 与 `www.您的域名`。
- **方式 2（GitHub Actions 自动部署）**：
  1. 本仓库已内置 `.github/workflows/ci-and-deploy.yml`。
  2. 在 GitHub 仓库 **Settings → Secrets and variables → Actions** 中添加 Secrets：`CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID`，并添加 Repository Variables：`PUBLIC_SITE_URL=https://您的域名`、`ENABLE_CF_DEPLOY=true`。

---

## 方案 B：零修改 NS 的 Cloudflare Pages 方案

如果您不希望触碰 Nameservers：
1. 在 Cloudflare Dashboard 创建 **Pages** 项目并关联 `GOD-OF-PPT/daman-hongren`（构建命令 `pnpm build`，输出目录 `dist`，环境变量 `PUBLIC_SITE_URL=https://www.您的域名`）。
2. 在 Pages → **Custom domains** 添加 `www.您的域名`，记录分配的 `*.pages.dev` 地址。
3. 在 Squarespace DNS 新增一条 `CNAME`：`www` → `daman-hongren.pages.dev`。
4. 在 Squarespace 域名设置中开启 **Domain Forwarding**，将根域名 `@` 301 永久重定向至 `https://www.您的域名`。

---

## 方案 C：零修改 NS 的 Vercel / GitHub Pages 备选

由于构建输出 `dist/` 100% 静态、零厂商锁定：
- **Vercel**：直接导入 GitHub 仓库，设置 `PUBLIC_SITE_URL`，按提示在 Squarespace DNS 添加 `@` 的 `A` 记录（`76.76.21.21`）与 `www` 的 `CNAME`（`cname.vercel-dns.com`）。
- **GitHub Pages**：开启 Pages Actions 发布，按 GitHub 官方文档在 Squarespace DNS 添加 `@` 的 4 条 GitHub Anycast `A` 记录与 `www` 的 `CNAME`。
