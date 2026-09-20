# 01 — Project Brief

## What this site is

An unofficial, fan-made informational hub for Olivie Blake's *Atlas Six* trilogy:
interpretation essays, comparison pieces, readable plot recaps, newcomer guides,
theories, and adaptation news.

It serves the existing fandom, and over time it is meant to cover its own hosting
costs and build a track record of community traction and editorial capability.

## What it explicitly is not

- Not official, not endorsed, not affiliated. Every page says so.
- Not a place that reproduces book text, official cover art, or promotional images.
- Not a commercial product in Phase 1 — no game, no paid content, no merchandise.
- **Not a wiki clone.** See "Positioning" below. This matters for what you write.

## Positioning — read this before writing any page

A Fandom wiki for this series already exists and owns the obvious search slot for
in-universe reference queries. It is thin, but Fandom's domain authority makes a
head-on fight for "[character] wiki" unwinnable.

So the strategy is to build what a wiki structurally does not do:

| Content type | Our position |
| --- | --- |
| Flat character stat data (ages, birthplaces, ability lists) | **Cede it.** Don't compete. |
| Interpretation and analysis essays | **Core differentiator.** |
| Comparison pieces ("books like...") | **Core differentiator.** Real search demand. |
| Readable plot recaps | Gap in the market — for readers returning before the next book. |
| Reading order / newcomer guides | High-intent search traffic. |
| Theory articles | Shareable on BookTok/Bookstagram. |
| Adaptation news | Recurring traffic as the Amazon series develops. |

This has a useful side effect for the build: **analysis and comparison content is
inherently low-risk for hallucination**, because it argues from premise-level
facts that are well documented in publisher and review sources, rather than from
scene-level detail that only exists in the novels. Lead with it.

Note on comparison pieces: the book is already marketed and discussed against
*The Secret History*, *Ninth House*, *If We Were Villains*, *Babel*, *A Deadly
Education*, *A Darker Shade of Magic* and *The Umbrella Academy*. Those are the
natural pairings.

Harry Potter is the exception. It pulls search traffic but it is a weak thematic
fit — this is adult dark academia built on moral ambiguity and a lethal
elimination premise, not a children's boarding-school series. Write it as an
explicit contrast piece, never as a straight similarity comparison. Fans will
find the latter shallow and it will damage the site's credibility with exactly
the audience it needs.

## Phase 1 scope — what is in and out

**In:** static content pages, disclaimer, sitemap, on-page SEO, privacy-friendly
analytics, Google Search Console verification, mobile-responsive layout.

**Out of Phase 1, deliberately:** comments, user accounts, quizzes, ads, affiliate
links, any database or backend, any social automation. These belong to Phases 2–3
and are gated on actual traffic, not on technical readiness.

If you find yourself wanting to build one of these because it would be easy, note
it in the build report instead. Each one adds cost or complexity, and the phase
gates exist to keep both proportional to real traction.

## Success criteria for this build

1. `npm run build` passes and produces a deployable static site.
2. Every factual claim on every page traces to a ledger entry with a source.
3. The uncertain-facts queue is honest and specific enough to review quickly.
4. A reader who has finished Book 1 finds at least one page worth sharing.
