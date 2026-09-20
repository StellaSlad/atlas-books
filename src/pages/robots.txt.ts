import type { APIRoute } from 'astro';

/**
 * Generated rather than kept as a static file so the Sitemap line always matches
 * the configured site URL. A hardcoded hostname here goes stale silently the
 * moment the real domain is registered.
 */
export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *
Allow: /

Sitemap: ${new URL('sitemap-index.xml', site)}
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
