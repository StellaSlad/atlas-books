# 04 — Technical Spec

## Stack

```
Domain registrar (Cloudflare Registrar or Namecheap)
        |
        v
GitHub repository (source of truth)
        |
        v
Cloudflare Pages (build + global CDN + free SSL)
        |
        v
Static HTML (no backend, no database in Phase 1)
```

**Generator: Astro.** Chosen over Eleventy for three reasons that matter here:

1. **Content collections validate frontmatter with a Zod schema at build time.**
   This is what turns the citation rule from a guideline into a gate — a factual
   page with no sources does not compile. Eleventy has no equivalent out of the box.
2. Official `@astrojs/sitemap` and first-class SEO/meta handling, both on the
   pre-launch checklist.
3. When Phase 2 adds a quiz, Astro islands allow one interactive component
   without turning the whole site into an app.

The site owner is not familiar with static site generators, so: keep the setup
conventional, avoid clever abstractions, and comment the config files.

## Dependencies

Only these. Ask before adding anything else.

- `astro`
- `@astrojs/sitemap`
- `@astrojs/mdx` (only if a page genuinely needs a component inline)

No CSS framework. Hand-written CSS in a single stylesheet with custom properties
is less for the owner to learn and less to go stale.

## File layout

```
src/
  content/
    config.ts           # collection schemas — the citation gate lives here
    analysis/
    compared/
    guides/
    characters/
    plot/
    news/
  layouts/
    BaseLayout.astro    # html shell, meta, analytics, footer disclaimer
    ArticleLayout.astro # article shell, spoiler banner, sources block
  components/
    Disclaimer.astro
    SourcesBlock.astro
    SpoilerBanner.astro
    CharacterArt.astro  # placeholder art system, see doc 05
    LastVerified.astro
  pages/
    index.astro
    about.astro
    sources.astro
    analysis/[...slug].astro
    compared/[...slug].astro
    guides/[...slug].astro
    characters/index.astro
    characters/[...slug].astro
    plot/[...slug].astro
    news/[...slug].astro
    404.astro
  styles/
    global.css
public/
  robots.txt
astro.config.mjs
```

## Content schema — the citation gate

In `src/content/config.ts`, define a shared source object and require it on every
factual collection:

```ts
const source = z.object({
  key:   z.string(),                 // stable short id, e.g. "panmac-complex"
  title: z.string(),
  publisher: z.string(),
  url:   z.string().url(),
  tier:  z.enum(['definitive','high','medium-high','medium','medium-low','low']),
  accessed: z.coerce.date(),
});

const factual = z.object({
  title: z.string(),
  description: z.string().min(50).max(160),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  spoilerLevel: z.enum(['none','book1','book2','book3']),
  sources: z.array(source).min(2),   // the two-source rule, enforced
  claimKeys: z.array(z.string()),    // ledger ids this page relies on
  draftStatus: z.enum(['needs-review','verified']).default('needs-review'),
  pendingItems: z.array(z.string()).default([]), // open uncertain-facts ids
});
```

Apply `factual` to `analysis`, `compared`, `guides`, `characters`, `plot` and
`news`. `min(2)` is the two-source rule made mechanical.

**Do not relax `min(2)`, make `sources` optional, or stub the array with
duplicate or placeholder entries to get a build passing.** If a page cannot meet
the schema, the page is not ready — say so in the build report.

Add a build-time assertion in `SourcesBlock.astro` that at least one listed source
is tier `definitive` or `high`. A page resting entirely on medium-tier sources
should fail loudly rather than publish quietly.

## Spoiler handling

`spoilerLevel` renders a visible banner at the top of the article, above the
fold, before any content. `none` renders a "safe for new readers" note instead —
that is a feature for the newcomer guide, not an absence.

## SEO

- Unique `<title>` and meta description per page, from frontmatter. No templated
  descriptions and no duplicates across pages.
- Canonical URL on every page.
- Open Graph and Twitter card tags, using original site imagery only — never
  book cover art. See doc 05.
- `@astrojs/sitemap` generating `/sitemap-index.xml`.
- `robots.txt` allowing everything and pointing to the sitemap.
- Descriptive slugs exactly as given in the content plan. Do not invent new ones.
- JSON-LD `Article` schema on article pages. Do not add `Review` or `Book` schema
  claiming ratings — that is structured-data spam and risks a manual action.

## Analytics

Cloudflare Web Analytics, loaded in `BaseLayout.astro` behind a
`PUBLIC_ANALYTICS_TOKEN` env var so the repo carries no token. Privacy-friendly
and cookieless, so no consent banner is needed — do not add one, and do not add
any analytics that would require one.

Leave a commented placeholder for the Google Search Console verification meta tag
with a note on where the owner gets the value.

## Accessibility and responsive

- Mobile-first. Test at 375px and at desktop width.
- Real alt text on every image, including placeholder art.
- Colour contrast at least 4.5:1 for body text.
- Keyboard-navigable, visible focus states.
- `prefers-color-scheme` dark mode, with an explicit `body` background in both.

## Deployment

Do not push to a remote or connect Cloudflare Pages without asking. Instead,
write `DEPLOY.md` covering, in order a beginner can follow:

1. Creating the GitHub repo and pushing
2. Connecting Cloudflare Pages (build command `npm run build`, output `dist`)
3. Setting `PUBLIC_ANALYTICS_TOKEN` in Pages environment variables
4. Attaching the custom domain once registered
5. Submitting the sitemap to Google Search Console

Note in that file that the domain and site name are still unchosen — the checklist
puts keyword research and a trademark search first, and the config should use a
clearly marked placeholder until the owner decides.

## Deleted content keeps building — read this before Stage 3

Astro's content layer keeps a persistent store at
**`node_modules/.astro/data-store.json`**. Deleting or renaming a Markdown file
does **not** remove it from the store, so the page carries on building from a
source file that no longer exists. Clearing `.astro/` and `dist/` does not help,
because that is not where the store lives.

This was found during Stage 2 by deleting a test fixture and watching the page
keep appearing in `dist/` and in the sitemap across three clean rebuilds.

It matters here because Stage 3 will rename and delete content files, and a stale
page is worse than a missing one: it is a live URL, in the sitemap, that nobody
can edit because its source is gone.

```bash
npm run rebuild   # clean + build, use this after deleting or renaming content
```

`npm run clean` removes `dist/`, `.astro/` and the data store. If a page appears
in `dist/` that has no corresponding file in `src/content/`, this is why.

## Verified in Stage 2

The citation gate was tested rather than assumed, with a throwaway fixture:

| Case | Result |
| --- | --- |
| Factual page with one source | Build fails — schema, `Array must contain at least 2 element(s)` |
| Two sources, both `medium` tier | Build fails — `SourcesBlock` throws, exit code 1, nothing emitted |
| Two `high` tier sources | Builds and emits normally |

The middle case matters most: exit code 1 means Cloudflare Pages rejects the
deploy rather than publishing an under-sourced page.

## Definition of done for Stage 2

`npm run build` passes with the full scaffold and zero content pages. Layouts,
components, schemas, sitemap, robots.txt and 404 all present. Then, and only
then, start writing content.

**Met on 2026-09-20:** 8 pages built, exit 0.
