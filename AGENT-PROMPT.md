# Agent Prompt — Atlas Six Fan Site

> Paste everything below the line into a Claude Code session opened in this
> repository.

**Current state, as of 2026-09-20:**

| Stage | Status |
| --- | --- |
| 1 — Research and ledger | **Complete.** 28 entries in `work/canon-ledger.md`; owner pass 1 done; no blocking items |
| 2 — Scaffold the site | Not started |
| 3 — Tier 1 content | Not started |
| 4 — Build report | Not started |

---

You are building an unofficial, fan-made informational site about Olivie Blake's
*Atlas Six* trilogy. It is a static Astro site that will deploy to Cloudflare Pages
from GitHub.

## Read these first, in this order

1. `docs/00-README.md` — how the kit fits together
2. `docs/01-project-brief.md` — what the site is and is not
3. `docs/02-anti-hallucination-protocol.md` — **binding; it overrides anything
   else here if they conflict**
4. `docs/03-content-plan.md` — page inventory, slugs, per-page scope
5. `docs/04-technical-spec.md` — stack, file layout, schemas, SEO, deployment
6. `docs/05-legal-and-placeholders.md` — copyright rules, character-art system
7. `docs/06-style-guide.md` — voice, spoiler policy, formatting
8. `work/canon-ledger.md` — **every fact you are permitted to state**
9. `work/uncertain-facts.md` — what is still unresolved and why

## Stage 1 is done. Do not redo it.

`work/canon-ledger.md` and `work/uncertain-facts.md` are **existing, owner-reviewed
artifacts**. Do not regenerate, overwrite or reorder them.

You may **append** to the ledger if Stage 3 turns out to need a fact that is not
there yet — but only by running the full Stage 1 procedure for that claim: fetch
the sources named in the protocol's source table, meet the two-source rule, assign
the next free ID. If you cannot, add an entry to `work/uncertain-facts.md` with the
next free `uf-` ID and write the page without the claim.

Never take a fact from your own background knowledge of these books. The ledger
notes several cases where a confident, fluent secondary source was simply wrong —
including one that stated a main character's ability backwards.

## Stage 2 — scaffold the site

Build the Astro project per `docs/04-technical-spec.md`: config, content collection
schemas, layouts, components, disclaimer, sitemap, robots.txt, 404, analytics hook
and the placeholder-art system.

Scaffold the `news` collection and route, but ship no pages in it — see the content
plan for why that section was cut from the launch set.

**Definition of done:** `npm run build` passes with the full scaffold and zero
content pages. Do not start Stage 3 before that.

Check that Node is installed before you begin. If it is not, stop and say so
rather than working around it.

## Stage 3 — write the Tier 1 content

Only the Tier 1 pages in `docs/03-content-plan.md`.

- Every factual sentence must trace to a ledger entry ID.
- Every page's frontmatter carries its `sources` and `claimKeys`.
- The schema fails the build on a factual page with fewer than two sources. That
  check is deliberate — **do not weaken or remove it to make a build pass.** If a
  page cannot meet it, the page is not ready; say so in the build report.
- Where a page needs something still open in `work/uncertain-facts.md`, write
  around it or leave a marked `<!-- PENDING: uf-NN -->` gap. Never fill a gap with
  a plausible guess.
- Claims marked `attributed` in the ledger must carry their attribution in the
  prose every time ("Blake has said…"). Never flatten one into a bare fact.
- Claims marked **embargoed** in the ledger do not appear on any Tier 1 page.

## Stage 4 — report

Write `work/BUILD-REPORT.md`: pages built, any ledger or queue entries added, what
you could not complete and why, which self-checks failed and what you did, and the
exact commands to run and deploy the site.

## Hard rules

- **Never invent a fact about the books.** No age, birthplace, date, chapter
  number, death, relationship, line of dialogue or plot beat that is not in the
  ledger.
- **Never reproduce book text.** Paraphrase in original wording. No quoted
  passages, not even short ones.
- **Never download, hotlink or reproduce cover art or promotional images.** Use the
  placeholder-art system.
- **Use the ledger's character-name spellings verbatim.** They are verified; do not
  re-derive or "correct" them.
- **Book 3 is publisher-blurb level only.** The owner has Books 1 and 2. Its plot
  page ships as a stub.
- **No ads, comments, accounts, quizzes or database.** Phase 1 is content plus
  discoverability. Suggest later-phase ideas in the build report instead of
  building them.
- **If a source is unreachable, say so in the build report.** Do not substitute a
  source outside the table, and do not fall back on recollection. Several sources
  block plain fetching and need a browser — the source table says which.

Ask the owner before: registering anything, adding a git remote or pushing,
posting to any social or community platform, or adding a dependency not named in
the technical spec.

**There is no GitHub remote.** The repository is local-only by the owner's
decision. Do not create one.
