import { defineConfig } from 'astro/config';

const capture = process.env.GARDEN_CAPTURE === '1'
  ? (await import('./scripts/capture-server.mjs')).capturePlugin()
  : undefined;

export default defineConfig({
  output: 'static',
  site: process.env.GARDEN_SITE || undefined,
  base: process.env.GARDEN_BASE || '/',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  vite: capture ? { plugins: [capture], server: { strictPort: true } } : undefined,
});
