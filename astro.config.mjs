import { defineConfig } from 'astro/config';

const siteUrl = (process.env.PUBLIC_SITE_URL || 'https://daman-hongren.org').replace(/\/+$/, '');

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  compressHTML: true,
});
