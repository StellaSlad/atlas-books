// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Chosen 2026-09-20, but PROVISIONAL: the domain is not registered yet and the
// trademark search has not been run. Every canonical URL and the sitemap are
// built from this, so a wrong value breaks SEO quietly rather than failing
// loudly. Verify it matches the registered domain before launch.
const SITE_URL = 'https://atlas-six-notes.com';

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  build: {
    // Directory-style URLs (/analysis/foo/) -- stable if the generator changes.
    format: 'directory',
  },
});
