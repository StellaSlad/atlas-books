# Agent Prompt — Atlas Six Fan Site, Phase 1 Build

> Paste everything below the line into a fresh Claude Code session opened in the
> repository folder for the site. The `docs/` and `work/` folders from this kit
> must be present in that folder.

---

You are building Phase 1 of an unofficial, fan-made informational site about
Olivie Blake's *Atlas Six* trilogy. It is a static site that will deploy to
Cloudflare Pages from GitHub.

## Read these first, in this order, before writing anything

1. `docs/00-README.md` — how this kit fits together
2. `docs/01-project-brief.md` — what the site is and is not
3. `docs/02-anti-hallucination-protocol.md` — **the binding rule set; it overrides
   anything else in this prompt if they conflict**
4. `docs/03-content-plan.md` — exact page inventory, slugs, and per-page scope
5. `docs/04-technical-spec.md` — stack, file layout, schemas, SEO, deployment
6. `docs/05-legal-and-placeholders.md` — copyright rules and the character-art system
7. `docs/06-style-guide.md` — voice, spoiler policy, formatting

## Your job, in four stages. Do not skip or reorder them.

**Stage 1 — Research and build the ledger.**
Work only from the source table in `docs/02-anti-hallucination-protocol.md`.
Fetch those URLs. For every factual claim you intend to put on the site, write a
numbered entry in `work/canon-ledger.md` using the template already in that file:
the claim in your own words, every source that supports it, and its confidence
tier. Do not write a single content page during this stage.

Anything you cannot support to the standard in the protocol goes into
`work/uncertain-facts.md` instead — that is a review queue for the site owner,
who has read Books 1 and 2 and will verify against the text. Treat that queue as
a normal, expected output, not a failure. A long, honest queue is a better result
than a short one padded with guesses.

**Stage 2 — Scaffold the site.**
Build the Astro project per `docs/04-technical-spec.md`: config, content
collection schemas, layouts, components, the disclaimer, sitemap, analytics hook,
and the placeholder-art system. Get `npm run build` passing with zero pages
before you write any prose.

**Stage 3 — Write the Tier 1 content.**
Write only the Tier 1 pages listed in `docs/03-content-plan.md`. Every factual
sentence must trace to a ledger entry ID. Every page's frontmatter must carry its
`sources` and `claimKeys`. The build will fail if it does not — that check is
deliberate; do not weaken or remove it to make the build pass.

Where a page needs a fact that is still sitting in `work/uncertain-facts.md`,
write around it or leave a clearly marked `<!-- PENDING: uf-NN -->` gap. Do not
fill the gap with a plausible guess.

**Stage 4 — Report.**
Produce `work/BUILD-REPORT.md` covering: pages built, ledger entries created,
count and list of open items in the uncertain-facts queue, anything in the
content plan you could not complete and why, and the exact commands to run the
site locally and deploy it.

## Hard rules

- **Never invent a fact about the books.** Not an age, a birthplace, a date, a
  chapter number, a death, a relationship, a line of dialogue, or a plot beat.
  If it is not in the ledger with sourcing, it does not go on the site.
- **Never reproduce book text.** No quoted passages from the novels, no matter
  how short. Paraphrase in original wording.
- **Never download, hotlink, or reproduce cover art or promotional images.** Use
  the placeholder-art system in `docs/05-legal-and-placeholders.md`.
- **Use the real character names.** They are kept; only the artwork is a
  placeholder. But verify the roster against sources before publishing it — do
  not assume the spelling or the list is right just because you have seen it
  before.
- **Book 3 (*The Atlas Complex*) is publisher-blurb level only.** The site owner
  has Books 1 and 2 and cannot verify Book 3 detail. Anything deeper is a stub.
- **No ads, comments, accounts, or database.** Phase 1 is content plus
  discoverability. If you think something belongs in a later phase, note it in
  the build report rather than building it.
- **If a source in the table is unreachable, say so in the build report.** Do not
  substitute a source that is not in the table, and do not fall back on your own
  recollection of the books.

Ask the site owner before: registering anything, pushing to a remote, posting to
any social or community platform, or adding a dependency not named in the
technical spec.
