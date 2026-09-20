// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { rehypeInlineSpoiler } from './src/plugins/rehype-inline-spoiler.mjs';
import { rehypeCards } from './src/plugins/rehype-cards.mjs';

// Chosen 2026-09-20, but PROVISIONAL: the domain is not registered yet and the
// trademark search has not been run. Every canonical URL and the sitemap are
// built from this, so a wrong value breaks SEO quietly rather than failing
// loudly. Verify it matches the registered domain before launch.
const SITE_URL = 'https://atlas-six-notes.com';

export default defineConfig({
  site: SITE_URL,

  // Astro's built-in fonts API. On 5.18.2 this MUST live under `experimental`.
  //
  // Careful: a top-level `fonts:` key is not rejected, it is silently DROPPED by
  // config validation, and the only symptom is the <Font /> component failing at
  // render with a message about experimental fonts. Verified on this version --
  // if you upgrade Astro and fonts stop loading, check whether this moved out of
  // experimental.
  //
  // Fonts are downloaded and self-hosted at build time. That is deliberate: the
  // site uses cookieless analytics specifically so it needs no consent banner,
  // and pulling fonts from Google's CDN would send every visitor's IP to Google
  // and undo that.
  experimental: {
    fonts: [
      {
        // Bookish transitional serif for headings and the wordmark. Replaced
        // Cinzel, whose Roman inscriptional capitals were more theatrical than
        // wanted -- this is a closer match to the reference the owner supplied,
        // and unlike Cinzel it is readable at any size, not just in caps.
        provider: fontProviders.fontsource(),
        name: 'Lora',
        cssVariable: '--font-display',
        weights: [500, 600],
        subsets: ['latin'],
        fallbacks: ['Georgia', 'serif'],
      },
      {
        // Body text. Real small caps and old-style numerals, which the nav,
        // the headings and the sources block all use.
        provider: fontProviders.fontsource(),
        name: 'EB Garamond',
        cssVariable: '--font-body',
        // 400 for body, 600 for strong/h3. 500 was unused. Italic is needed for
        // emphasis, blockquotes and the interpretation notice.
        weights: [400, 600],
        styles: ['normal', 'italic'],
        subsets: ['latin'],
        fallbacks: ['Georgia', 'serif'],
      },
    ],
  },

  // Lets plain Markdown mask a single passage with ||double pipes||, so a mostly
  // safe page does not have to gate itself entirely. Local plugin, no dependency.
  markdown: {
    rehypePlugins: [rehypeInlineSpoiler, rehypeCards],
  },

  integrations: [sitemap()],
  build: {
    // Directory-style URLs (/analysis/foo/) -- stable if the generator changes.
    format: 'directory',
  },
});
