import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.DASHBOARD_URL ?? 'http://localhost:4321',
  trailingSlash: 'never',
  build: { format: 'directory' },
  // Astro 7 defaults to 'jsx', which drops the space between text and an
  // inline link on the next line ("See our" + link). Keep the earlier rules.
  compressHTML: true,
});
