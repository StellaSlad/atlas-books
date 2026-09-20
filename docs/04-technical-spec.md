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

**This survived the design pass.** A dark-academia treatment was researched and
implemented on 2026-09-20 and it added **no runtime dependencies at all**. Every
lever that creates the atmosphere is CSS or already in Astro:

| Want | How | Dependency |
| --- | --- | --- |
| Period typography | Astro's fonts API, self-hosted at build | none |
| Paper grain | data-URI SVG as a background image | none |
| Vignette | radial gradient on the body background | none |
| Drop caps, small caps, old-style numerals | CSS | none |
| Ornamental rules, sigil | inline SVG | none |
| Motion | CSS keyframes | none |

A JS animation library was considered and rejected: on a static reading site it is
dead weight against the Core Web Vitals this project is trying to win on. The
built site ships **zero JavaScript files**.

## Fonts

Cinzel (display, weight 600 only) over EB Garamond (body, 400/600, roman and
italic). Configured through Astro's fonts API, which downloads and self-hosts at
build time.

Self-hosting is not just a performance choice. The site uses cookieless analytics
specifically so it needs no consent banner; pulling fonts from Google's CDN would
send every visitor's IP to Google and undermine that.

**Config trap, verified on Astro 5.18.2.** The fonts array must live under
`experimental.fonts`. A top-level `fonts:` key is **not rejected — it is silently
dropped** by config validation, and the only symptom is `<Font />` failing at
render with a message about experimental fonts. Much of the documentation and most
tutorials show one or the other without saying which version they apply to. If
fonts break after an Astro upgrade, check whether this graduated out of
`experimental`.

**Do not add `preload`.** It applies to every variant of a family, which put eight
blocking requests in the head. Astro emits a metric-adjusted Georgia fallback per
face, so text paints immediately and the swap barely shifts. If LCP ever needs it,
add `preload` to the body face only, and measure.

## Cards and surfaces

`--surface` is **lighter** than `--bg` in both themes. That direction matters: a
card darker than the page reads as a sunken panel rather than a raised one, and
at low contrast it just looks like a rendering mistake. The first version had it
backwards and the cards were effectively invisible.

The light theme's ground is deliberately a mid-tone paper (`#dad2c0`) so cards
have somewhere to lift to. Both themes are tuned to roughly the same perceived
step, about 1.28:1 — measured, not eyeballed.

**If you change the ground, move the card with it.** Lightening the page alone
squeezes the separation until the cards disappear again, which is how they became
invisible the first time.

Shadows carry part of the lift in light mode and almost none in dark, where a
drop shadow on a near-black ground is invisible. There the surface difference and
the hairline border do the work.

## Two kinds of index page, on purpose

`/analysis`, `/compared` and `/characters` use cards with artwork. `/guides`
uses a dense list with none.

That is a deliberate split, not an oversight. Essays are **chosen** — you browse,
something catches you, and atmosphere earns its place. Guides are **looked up** —
you arrive with a question and want the answer in one glance, and a row of
pictures slows that down while making a reference section look like a magazine.

The side effect is useful too: the two kinds of page are visibly different, so a
reader learns which part of the site they are in without reading the heading.

Do not add banners to `/guides` for consistency's sake. The inconsistency is the
point.

## Images

Banner and character artwork lives in **`src/assets/`**, not `public/`, and is
referenced from frontmatter by a path relative to the content file:

```yaml
image: ../../assets/banners/elimination.jpg
```

`public/` serves a file exactly as dropped. `src/` runs it through Astro's
pipeline (sharp, already a dependency), which converts to WebP, generates a
responsive srcset, hashes the filename for permanent caching, and supplies
width/height so the card does not shift while loading.

**Drop in the raw file. Do not pre-convert or pre-shrink** — the pipeline has
more to work with from the original, and hand-optimising gets skipped by about
the third image.

**Measured, not assumed.** A 659KB source JPEG through this pipeline emitted
WebP variants at 6KB / 29KB / 88KB / 364KB, with the markup serving 480w, 800w
and 1200w from a srcset. A phone fetches about 6KB. The original is emitted to
`dist/` but never referenced.

The schema uses Astro's `image()` helper, which is why `content.config.ts`
builds its schemas as functions of `image` rather than as plain objects.

## Design tokens and contrast

Dark-first: the dark theme is the showpiece, the light theme is aged paper rather
than plain white, and both follow `prefers-color-scheme` with `data-theme`
overriding.

**Every foreground/background pair was checked against WCAG AA before being
committed.** Lowest ratio in either theme is 4.77:1. Dark academia palettes drift
toward low contrast very easily and the spec requires 4.5:1 on body text — so
re-check any colour you change rather than eyeballing it.

One technique note: the grain is a data-URI SVG used as a **background image**,
not a live `filter: url(#noise)`. A live `feTurbulence` filter is recomputed per
pixel on every paint, which is expensive on high-DPI phones. As a background image
the browser rasterises one tile and repeats it; `stitchTiles='stitch'` is what
makes the tile seamless.

The vignette is a background layer on `body` itself, so it always sits behind text
and can never eat into contrast.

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

The original banner only *announced* a risk. Scroll past it and you have read the
thing you were warned about. It is now a gate.

**Three layers, degrading safely:**

1. **No JavaScript** — a page with `spoilerLevel` above `none` ships with its
   content blurred and a Reveal control that is a plain checkbox and label.
   Nothing is unreadable, and nothing is accidentally read.
2. **Reading preference** — the reader sets how far through the trilogy they are,
   once, at the foot of any page. It is stored in `localStorage` on their own
   device; nothing is transmitted, which matters on a site that runs cookieless
   analytics precisely so it needs no consent banner.
3. **No flash of gated content** — an inline script in `<head>`, above the
   stylesheet, applies the stored level to `<html data-read-level>` before first
   paint. The unlock rules are then plain CSS. They are enumerated rather than
   computed because CSS cannot compare attribute values numerically, and doing it
   in CSS is what avoids the flash.

**Content is blurred, never removed.** That is an SEO decision as much as a design
one: blurred text is still rendered and in the DOM, so it indexes fully.
`display: none` would risk being discounted.

Masthead and sources sit **outside** the gate. The title is already in search
results, so hiding it protects nobody and makes the page look broken; and being
able to check the sourcing without revealing the piece is the point of the site.

**Inline spoilers.** `||double pipes||` in Markdown mask a single passage, so a
mostly safe page need not gate itself entirely. Implemented as a local rehype
plugin (`src/plugins/rehype-inline-spoiler.mjs`) rather than by switching content
to MDX — content files stay plain Markdown and no dependency is added.

`spoilerLevel: none` still renders the "safe for new readers" note. That is a
feature for the newcomer guide, not an absence.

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

**Do not run `npm run rebuild` while `npm run dev` is running.** They share that
data store. Clearing it under a live dev server produced a build with every
content collection empty — 8 pages instead of 29, no error, exit 0. Stop the dev
server first, or use plain `npm run build`.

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
