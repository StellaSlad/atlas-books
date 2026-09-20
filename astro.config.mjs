// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PLACEHOLDER. The site name and domain are not chosen yet -- the pre-launch
// checklist puts keyword research and a trademark search first. Change this to
// the real domain before launch; the sitemap and every canonical URL are built
// from it, so a wrong value here quietly breaks SEO rather than failing loudly.
const SITE_URL = 'https://SITENAME-TBD.pages.dev';

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  build: {
    // Directory-style URLs (/analysis/foo/) -- stable if the generator changes.
    format: 'directory',
  },
});
