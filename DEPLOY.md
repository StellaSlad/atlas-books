# Deploying

Written for someone who has not used a static site generator before. Nothing here
has been run yet — the repository is local-only by choice and there is no GitHub
remote.

## Running it locally

```bash
npm install
npm run dev
```

Then open <http://localhost:4321>. Edits to files under `src/` appear immediately.

To check what will actually be published:

```bash
npm run build
npm run preview
```

`npm run build` writes the finished site to `dist/`. That folder is what gets
deployed; it is not committed to git.

## If a page appears that you deleted

```bash
npm run rebuild
```

Astro caches content in `node_modules/.astro/data-store.json`, and deleting a
Markdown file does not clear it — the page keeps building from a file that no
longer exists. `npm run rebuild` cleans the cache and builds fresh. Use it any
time you delete or rename something under `src/content/`.

## Before going live

Three things are deliberately unset:

| What | Where | Note |
| --- | --- | --- |
| Site name | `src/config.ts`, `astro.config.mjs` | Currently `SITENAME-TBD`. Keyword research and a trademark search come first |
| Domain | `astro.config.mjs` → `SITE_URL` | Every canonical URL and the sitemap are built from this. Wrong value breaks SEO quietly rather than failing |
| Contact address | `src/pages/about.astro` | Currently `CONTACT-TBD` |

Search the repo for `TBD` to find them all.

## Putting it on GitHub

Only when you want to. The commits already exist locally.

```bash
winget install GitHub.cli
```

Then `gh auth login`, and:

```bash
gh repo create atlas-books --private --source . --push
```

## Connecting Cloudflare Pages

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**, and pick the repository. Private repositories work fine.
2. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
3. **Settings → Environment variables**, add `PUBLIC_ANALYTICS_TOKEN`. Get the
   value from Cloudflare **Web Analytics → Add a site**. Without it the analytics
   script simply does not render, which is fine — the site still works.
4. Every `git push` from then on rebuilds and redeploys automatically.

Note: the build fails on purpose if a content page is under-sourced. That is the
citation gate doing its job, not a broken deploy — read the error, fix the
sourcing, push again.

## Custom domain

Once the name is chosen and registered, Cloudflare Pages → **Custom domains** →
**Set up a domain**. Then update `SITE_URL` in `astro.config.mjs` and push, or the
sitemap and canonical tags will still point at the old address.

## Google Search Console

1. Add the property, choose the **HTML tag** method.
2. Paste the token into the commented-out `google-site-verification` meta tag in
   `src/layouts/BaseLayout.astro`, then push.
3. Once verified, submit `https://<your-domain>/sitemap-index.xml`.
