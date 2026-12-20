import { defineConfig } from 'astro/config';

const siteUrl = (process.env.PUBLIC_SITE_URL || 'https://daman-hongren.org').replace(/\/+$/, '');
const basePath = (process.env.PUBLIC_BASE_PATH || '').replace(/\/+$/, '');

export default defineConfig({
  site: siteUrl,
  ...(basePath ? { base: basePath } : {}),
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  compressHTML: true,
});
