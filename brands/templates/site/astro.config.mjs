import { defineConfig } from 'astro/config';

// Per-brand sites override `site` at deploy time via an env var.
export default defineConfig({
  site: process.env.BRAND_SITE_URL ?? 'https://example.com',
  trailingSlash: 'never',
  build: { format: 'directory' },
  // Astro 7 defaults to 'jsx', which drops the space between text and an
  // inline link on the next line ("See our" + link). Keep the earlier rules.
  compressHTML: true,
  vite: {
    server: { hmr: { overlay: true } },
  },
});
