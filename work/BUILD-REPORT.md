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

## Stage 3 — content (2026-09-20)

**Status: complete for Tier 1.** 15 content pages written, 23 pages built,
`npm run build` exit 0.

### Pages

| Section | Pages |
| --- | --- |
| Analysis | the-elimination-mechanic, is-atlas-blakely-the-villain, is-anyone-meant-to-be-likeable, what-dark-academia-actually-means |
| Compared | not-harry-potter |
| Guides | age-rating-and-content-warnings, reading-order, new-reader-guide, books-like-the-atlas-six |
| Characters | libby-rhodes, nico-de-varona, reina-mori, parisa-kamali, callum-nova, tristan-caine |

Every page carries a `sources` array and `claimKeys`, so every one passed both
halves of the citation gate. No page rests on medium-tier sources alone.

### Three changes to the content plan, all from the keyword research

- **Added `/guides/age-rating-and-content-warnings`.** The research found this was
  the biggest gap in the plan: `the atlas six age rating` is the third
  autocomplete suggestion on the bare head term, and the incumbents are a content
  farm and two Goodreads threads.
- **Renamed `/analysis/is-atlas-a-villain` to `is-atlas-blakely-the-villain`.**
  The original query returns Toy Story, Greek myth, BioShock and Yu-Gi-Oh.
- **Repointed `/guides/reading-order`** around "is it a standalone" rather than
  the 1-2-3 ordering, which is held by Pan Macmillan and the author's own site.

### How the open queue item was handled

`uf-018` (content warnings) is unresolved, and it sits at the centre of the
age-rating page. Rather than guess or drop the page, that section states what is
confirmed, states plainly that the specific warnings rest on one medium source
and are being verified, and tells the reader to treat it as a real signal and
check elsewhere too. The page carries `pendingItems: ["uf-018"]`, which renders a
visible note, and the source has a `<!-- PENDING: uf-018 -->` marker.

This is arguably a better page than a confident one would have been — it is the
only page on the subject that says how sure it is.

### Embargoed material stayed out

Two ledger items are marked embargoed and appear nowhere: Tristan Caine's
later-book ability, and the fact that this cycle's elimination does not go as the
rule describes. The elimination essay explains how the mechanic is supposed to
work and stops there.

The Tristan page does something useful with the other half of that finding: it
states directly that some summaries describe him as an illusionist and that this
is backwards. Correcting a widespread error is exactly what the sourcing
discipline buys.

### Two problems hit

**Meta descriptions overran.** Three of the first four pages exceeded the 160
character schema limit. The build caught all three by name — a case where the
schema did work it was not specifically designed for.

**YAML broke on colons.** Character `role` values like "The appetite: the same
power as Libby" are valid prose and invalid unquoted YAML. The generator now
quotes `role` and `description` and asserts neither contains a double quote.
Worth knowing for any future content written by script.

### Not done

Tier 2 remains: the plot recap pages (blocked on `uf-007`, `uf-008`), and the four
comparison essays deferred because the owner has not read those books yet.
`/news/adaptation` stays cut.

### Verification

- 22 URLs in the sitemap, all on the configured domain.
- Spoiler banners render at the correct level, including `book2` on the
  likeability essay.
- Interpretation notice renders on all five argued pages.
- Placeholder art and its caption render on character pages.
- Title tags come out as `Tristan Caine | Atlas Six Notes` — the disambiguation
  the site name was chosen for, working as intended.
