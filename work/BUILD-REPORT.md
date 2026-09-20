# Build Report

## Stage 2 — scaffold (2026-09-20)

**Status: complete.** `npm run build` passes, exit 0, 8 pages, zero content pages —
which is the defined done state for this stage.

### Environment

Node v24.21.0, npm 11.19.0. Astro 5.1, `@astrojs/sitemap` 3.2. No other runtime
dependencies. `@astrojs/mdx` was listed as optional in the spec and turned out not
to be needed — character art renders from frontmatter through the layout, so no
page needs a component inline.

### What was built

| Area | Files |
| --- | --- |
| Config | `astro.config.mjs`, `src/config.ts`, `tsconfig.json`, `.env.example` |
| Citation gate | `src/content.config.ts`, `src/components/SourcesBlock.astro` |
| Layouts | `BaseLayout.astro`, `ArticleLayout.astro` |
| Components | `Disclaimer`, `SpoilerBanner`, `CharacterArt`, `SourcesBlock` |
| Routes | index, about, sources, 404, robots.txt, and index + `[...slug]` per collection |
| Styling | `src/styles/global.css` — tokens, light and dark, mobile-first |
| Docs | `DEPLOY.md` |

Collections scaffolded: `analysis`, `compared`, `guides`, `characters`, `plot`,
`news`. All empty. `news` is empty on purpose — `/news/adaptation` was cut from
Tier 1 because the adaptation is currently unreportable.

### The citation gate was tested, not assumed

| Case | Result |
| --- | --- |
| Factual page with one source | Build fails at the schema: `Array must contain at least 2 element(s)` |
| Two sources, both `medium` tier | Build fails in `SourcesBlock`, **exit code 1**, no HTML emitted |
| Two `high` tier sources | Builds and emits normally |

The middle case is the one that matters: exit 1 means Cloudflare Pages rejects the
deployment rather than publishing an under-sourced page. The fixture used for this
was removed afterwards.

### Two problems found and fixed

**1. Deleted content keeps building.** After removing the test fixture, its page
kept appearing in `dist/` and in the sitemap across three clean rebuilds. Astro's
content layer persists to `node_modules/.astro/data-store.json`, which is not
cleared by deleting `.astro/` or `dist/`.

This would have bitten Stage 3 hard, because renaming a content file would leave a
live orphaned URL in the sitemap with no editable source. Added `npm run clean`
and `npm run rebuild`, and documented it in the technical spec and `DEPLOY.md`.

**2. HTML entities rendered literally.** The site tagline read
`Olivie Blake&rsquo;s` on the homepage, because entities inside a JavaScript string
are escaped when rendered through an expression. Fixed in `src/config.ts` and
`src/pages/guides/index.astro` by using real typographic characters. The instances
in `about.astro` are in literal markup and were correct as they stood.

Verified in the browser afterwards rather than trusting the build's exit code.

### Checked in a browser

- 375px width: no horizontal scroll, nav wraps cleanly, 16px gutters hold.
- Dark mode via `prefers-color-scheme`: tokens resolve, contrast holds, explicit
  body background present.
- Empty states render as intended rather than as blank sections.
- Footer disclaimer present on every page.
- `/`, `/characters/`, `/about/`, `/sources/` all HTTP 200.

### Deliberately not built

Comments, accounts, quizzes, ads, affiliate links, any database, social embeds.
Phase 1 is content plus discoverability.

One thing worth considering for Phase 2: `/sources` explains the sourcing method
publicly. Almost no fan site has anything comparable, and it costs nothing. It may
be worth linking more prominently than the footer once there is content to justify
the claim.

### Open placeholders

| Placeholder | Where | Blocked on |
| --- | --- | --- |
| `SITENAME-TBD` | `src/config.ts`, `astro.config.mjs` | Keyword research, then a trademark search |
| `SITE_URL` | `astro.config.mjs` | Domain registration |
| `CONTACT-TBD` | `src/pages/about.astro` | Owner decision on a contact route |
| Search Console token | `src/layouts/BaseLayout.astro` | Verification, after deploy |
| `PUBLIC_ANALYTICS_TOKEN` | Cloudflare Pages env | Set at deploy time, never in the repo |

### Commands

```bash
npm install
npm run dev        # http://localhost:4321
npm run build
npm run preview
npm run rebuild    # after deleting or renaming content
```

---

## Stage 3 — content

Not started.
