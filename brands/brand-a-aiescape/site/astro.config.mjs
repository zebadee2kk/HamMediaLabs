import { defineConfig } from 'astro/config';

// Brand A site. Override `site` at deploy time via the
// BRAND_SITE_URL env var on Cloudflare Pages.
export default defineConfig({
  site: process.env.BRAND_SITE_URL ?? 'https://aiescape.example',
  trailingSlash: 'never',
  build: { format: 'directory' },
  // Astro 7 defaults to 'jsx', which drops the space between text and an
  // inline link on the next line ("See our" + link). Keep the earlier rules.
  compressHTML: true,
  vite: {
    server: { hmr: { overlay: true } },
  },
});
