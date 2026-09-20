# atlas-books

Source for an unofficial, fan-made informational site about Olivie Blake's
*Atlas Six* trilogy — interpretation essays, comparison pieces, readable recaps
and newcomer guides.

**This is an unofficial fan project. It is not affiliated with or endorsed by
Olivie Blake, Tor Books, or Macmillan.**

## Status

Pre-build. The repository currently holds the agent kit — the reference documents
an AI agent reads before scaffolding and writing the site. No site code yet.

## Layout

| Path | What it is |
| --- | --- |
| `AGENT-PROMPT.md` | The prompt that drives the build. Start here |
| `docs/` | Reference documents the agent reads. See `docs/00-README.md` |
| `work/` | Files the agent fills in: the sourced-fact ledger and the review queue |

## Planned stack

Astro → GitHub → Cloudflare Pages. Static output, no backend, no database in
Phase 1. Details in `docs/04-technical-spec.md`.

Astro is chosen partly for its content-collection schemas, which are used here to
make the sourcing rule mechanical: a factual page without at least two cited
sources fails the build.

## Open blockers

- Site name and domain are unchosen. Keyword research and a trademark search come
  first — the config uses a marked placeholder until then.
- *The Atlas Complex* (Book 3) content is limited to publisher-blurb level and
  ships as a stub.

## Content rules

No book text is reproduced. No official cover art or promotional images are used.
Character names are kept; artwork is an original placeholder pending real
illustration. Every factual claim traces to a cited source.

Full rules in `docs/02-anti-hallucination-protocol.md` and
`docs/05-legal-and-placeholders.md`.
