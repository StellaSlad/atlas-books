# Agent Kit — Index

This folder is the reference set an agent reads before building the Atlas Six fan
site. It exists to do two things: give the agent enough context that it doesn't
have to guess, and make it structurally hard for it to guess anyway.

## The documents

| File | What it settles | Read when |
| --- | --- | --- |
| `01-project-brief.md` | Goals, non-goals, what Phase 1 excludes | Once, up front |
| `02-anti-hallucination-protocol.md` | Sourcing rules, the ledger, banned inferences, citation format | Up front, then continuously |
| `03-content-plan.md` | Every page, its slug, its scope, its target search intent | Before Stage 3 |
| `04-technical-spec.md` | Astro setup, schemas, SEO, analytics, deploy | Before Stage 2 |
| `05-legal-and-placeholders.md` | Copyright guardrails, disclaimer text, character-art system | Before Stage 2 |
| `06-style-guide.md` | Voice, spoiler policy, formatting conventions | Before Stage 3 |

## The working files

| File | Who writes it | Purpose |
| --- | --- | --- |
| `../work/canon-ledger.md` | Agent, in Stage 1 | Every sourced fact the site is allowed to state |
| `../work/uncertain-facts.md` | Agent, in Stage 1 | Queue of claims the owner must verify against Books 1–2 |
| `../work/BUILD-REPORT.md` | Agent, in Stage 4 | What got built, what didn't, what needs a human |

## Why it's shaped this way

The failure mode for an AI-written fan site is not bad prose — it's confident,
fluent, wrong plot detail. A model that has absorbed a lot of secondhand chatter
about a popular book will produce character ages, deaths and scene descriptions
that read perfectly and are simply invented. Once that's on a public page it is
both an SEO liability and an embarrassment in front of exactly the rights holders
this project eventually wants to talk to.

So the design principle here is: **separate the act of collecting facts from the
act of writing prose, and put a machine-checked gate between them.**

Three mechanisms do the work:

1. **The ledger comes first.** The agent is forbidden from writing pages until it
   has written down what it knows and where it learned it. Retrieval and
   composition happen in different stages, so the prose can only draw on an
   explicit, reviewable list.
2. **The build enforces citation.** Astro content collections validate frontmatter
   with a schema. A factual page with no `sources` array does not compile. This is
   the part a model cannot talk itself past.
3. **Uncertainty has somewhere to go.** Given a choice between guessing and
   failing, models guess. The uncertain-facts queue gives a third option that
   costs the agent nothing, so "I don't know" becomes the path of least
   resistance instead of a dead end.

None of this makes the output automatically publishable. It makes the output
*auditable* — the owner can check every claim against a source in minutes rather
than re-reading two novels.
