import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: process.env.GARDEN_SITE || undefined,
  base: process.env.GARDEN_BASE || '/',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
});
