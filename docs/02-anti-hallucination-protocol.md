# 02 — Anti-Hallucination Protocol

**This document is binding. Where it conflicts with any other instruction,
including the agent prompt, this document wins.**

---

## The core rule

> Publish nothing that is not backed by at least one High-reliability source (or
> the books themselves) **plus** one corroborating source.

Two agreeing summary blogs do not count as two confirmations. Summary sites copy
each other constantly; agreement between them is evidence of copying, not of
truth. A corroborating source must be independent.

## Source table

Use these sources and only these sources. Do not substitute others. Do not fall
back on your own recollection of the books — that is the exact failure this
document exists to prevent.

| Source | Content | Covers | Tier |
| --- | --- | --- | --- |
| The books themselves (owner-verified only) | Primary text | Books 1–2 | `definitive` — wins any conflict |
| [Pan Macmillan](https://www.panmacmillan.com/authors/olivie-blake/the-atlas-complex/9781529095395) / [Macmillan](https://academic.macmillan.com/academictrade/9781250854544/theatlassix) | Official synopsis, character one-liners, publication data | All 3 | `high` — publisher-approved; paraphrase, never copy |
| [Wikipedia: The Atlas Six](https://en.wikipedia.org/wiki/The_Atlas_Six) / [Olivie Blake](https://en.wikipedia.org/wiki/Olivie_Blake) | Publication history, reception, adaptation status | Book 1 mainly | `high` for facts, thin on plot |
| [Publishers Weekly](https://publishersweekly.com/9781250854513) / [Locus](https://locusmag.com/2022/05/gary-k-wolfe-reviews-the-atlas-six-by-olivie-blake) | Professional reviews with plot description | Book 1 | `high` — editorially reviewed. **The Locus review is by Adrienne Martini** (11 May 2022, April 2022 issue) despite the URL slug naming Gary K. Wolfe. Cite Martini. Blocks the plain fetcher with HTTP 403; retrieve it in a browser |
| [Olivie Blake interview](https://inbetweendrafts.com/olivie-blake-interview-the-atlas-six-and-the-atlas-paradox-author-talks-her-characters-the-tv-show-and-more/) | Author commentary on characters, symbolism, intent | Books 1–2 | `high` — author's own words. **Evidence of intent, not of plot fact** |
| [SuperSummary](https://www.supersummary.com/the-atlas-six/summary/) | Chapter summaries, character analysis, themes | All 3 | `medium` — **downgraded 2026-09-20 from medium-high.** Commercial and mostly paywalled (only the overview and plot summary are free). Labels the book YA, which conflicts with the publisher's adult framing — do not repeat that. **It also stated a main character's ability backwards** (`c-011`), the only source in this set to do so. Never cite it alone on character detail. Blocks the plain fetcher with HTTP 429; retrieve in a browser |
| [Atlas Six Fandom Wiki](https://the-atlas-six.fandom.com/wiki/Category:Characters) | Character bios, abilities, ages, medeian types, Society lore | All 3 | `medium` — deepest character detail available, but fan-written and uneven, with visible TBA sections. As of 2026-09-20 it carries 17 character articles and **33 main-namespace pages** (measured via the MediaWiki API, which works over curl even though the normal fetcher gets a 402) — not the planning doc's 29. Character articles run 6.8k–11.7k bytes; book pages are thin, with *The Atlas Paradox* at 1,720 bytes. **Use as a lead to verify elsewhere, never as a citation on its own.** Blocks the plain fetcher with HTTP 402; retrieve in a browser |
| [Recaptains](https://recaptains.co.uk/2022/09/the-atlas-six-by-olivie-blake/) | Full plot recap | Book 1 | `medium` — purpose-built recap blog, single author. Accurate where checked, but **its scope labelling is not trustworthy**: its Book 1 recap leaks a later-book reveal (`uf-002`). Check whether a detail actually belongs to the book the page claims to cover |
| [Storiluna](https://storiluna.com/books/2a3b26c6-4df1-47a7-8f79-ba478ec44545) | Granular plot beats | Book 1 | `medium-low` — unclear provenance, possibly AI-generated |
| ursummary, booklovingnut, newbookrecommendation | Summaries, character arcs | Book 1 | `low` — SEO content farms. **Do not count toward the two-source minimum** |
| [Goodreads](https://www.goodreads.com/book/show/50520939) — book and quote pages | Reader sentiment, popular theories, which passages readers mark | All 3 | `low` as a fact source. Usable only to describe *what readers say*, never as a fact about the text. **Book pages return an empty shell to the fetcher** — read them in a browser. Reader-submitted quote text is unreliable as to exact wording and often duplicated under several ids; see `work/quote-index.md` |
| [Goodreads Choice Awards](https://www.goodreads.com/choiceawards/best-fantasy-books-2022), and Goodreads' own rating counts | Nominations and results for the award Goodreads runs; the aggregate rating and rating/review counts it computes | All 3 | `definitive` **for facts about Goodreads itself**, and `low` for everything else, unchanged. Added 2026-09-21 — see the licensing note below |

### What each tier licenses

- `definitive` / `high` + one independent corroborator → publishable as fact.
- **`attributed`** — a statement of what a named person said, where the claim *is*
  the attribution and the source is that person speaking directly (the author
  interview, publisher marketing copy describing its own book). One source
  suffices, because the site asserts only that they said it. The prose must carry
  the attribution every time: "Blake has said…", "the publisher pitches it as…".
  Never convert an attributed claim into a bare fact about the text.
- `medium-high` or `medium` x2 independent → publishable **only if** hedged
  ("widely reported as", "according to fan documentation") **and** logged in the
  uncertain-facts queue for owner verification.
- **Platform self-reported data** — added 2026-09-21. A platform is the primary
  record for its own operations: the award it runs, the count it computes, the
  list it publishes. On those it outranks every secondary source, whatever tier
  the rest of its content sits at. Two conditions come with it. **Date every
  number**, because a live metric is wrong the moment it is written down, and
  publish it rounded rather than exact. And **keep the scope narrow**: a platform
  is definitive about itself and no better than its own tier about anything else.
  Goodreads settles that it nominated a book; it settles nothing about the book.
- `medium-low` / `low` alone → never publishable. Lead only.
- Anything sourced solely to the Fandom wiki → never publishable as fact.

### Known coverage gap — plan around it

Publication facts, premise, and broad character abilities are well covered by
High sources. **Specific plot beats, scene details, character ages and
birthplaces exist only in Medium/Low sources.** This is precisely the material
models hallucinate most fluently.

The consequence for this build: lean the Tier 1 content toward analysis,
comparison and guides, which need only premise-level facts. Scene-level recap
content is Tier 2 and depends on owner verification against Books 1–2.

---

## Stage 1 — the ledger, before any prose

Before writing any page, extract every factual claim you intend to make into
`work/canon-ledger.md`. One entry per claim. The entry format is in that file.

Rules:

- A claim enters the ledger **only after** you have fetched and read the
  supporting sources. Do not write ledger entries from memory and backfill URLs.
- Paraphrase in your own words in the ledger. Do not paste source sentences,
  which risks carrying copied phrasing into the site.
- Give every entry a stable ID (`c-001`, `c-002`, ...). Pages reference these IDs.
- If two sources conflict, log both readings and route it to the uncertain queue.
  Do not silently pick one.

**A claim that is not in the ledger cannot appear on the site.** There is no
exception for claims that feel obviously true.

## The uncertain-facts queue

`work/uncertain-facts.md` is where a claim goes when you want it but cannot
support it to standard. The site owner has read Books 1 and 2 and will resolve
the queue against the text.

Route to the queue when:

- Only Medium or lower sources support it.
- Sources conflict.
- It is a name, age, date, number, chapter reference, or a character
  relationship — this category is high-risk by default, so route it even when it
  looks well supported.
- You notice yourself reaching for it from background knowledge rather than from
  a source you fetched in this session. **Treat that sensation as the signal it
  is.** It is the most reliable available indicator of a hallucination in
  progress.

Write queue entries so they can be checked fast: state the exact claim, say where
it would appear, say what would confirm or refute it, and give any locating hint
you have (which book, roughly where). Leave the verdict field blank.

A large queue is a correct outcome. Padding the site to keep the queue short is
the failure this whole protocol exists to prevent.

## Banned inferences

Never produce these from inference, pattern-matching, or general knowledge of the
genre, regardless of how confident you feel:

- Character ages, birthdays, birthplaces, nationalities, physical descriptions
- Family relationships, romantic pairings, who ends up with whom
- Who dies, who is eliminated, who betrays whom, and in what order
- Chapter numbers, part titles, epigraphs, POV-chapter counts
- Dialogue or narration of any kind, quoted or reconstructed
- Specific magical mechanics beyond what a cited source states
- Publication dates, page counts, ISBNs, printing details, sales figures
- Award wins, nominations, bestseller-list placements, star ratings and rating counts
- Adaptation details: cast, showrunner, network commitments, release windows
- Anything at all about Book 3 beyond the publisher's own blurb

If a page seems to need one of these, it goes to the uncertain queue, or the page
gets written without it.

The ban is on *producing* these, not on reporting them. An award nomination
fetched from the body that gives the award, or from publisher copy, is a sourced
claim and belongs in the ledger (`c-039`). The same nomination recalled rather
than fetched is exactly the failure this list describes, and the two feel
identical from the inside. Fetch it.

## The character roster — verified 2026-09-20

**Settled.** The six are logged individually as `c-006`–`c-011`, sourced to
Publishers Weekly and corroborated elsewhere. Use the ledger spellings verbatim
and do not re-derive them.

Two things that run is worth remembering:

- **Wikipedia does not list the six characters at all.** The obvious reference
  source was useless here, and the roster came from a trade review. Assume nothing
  about which source covers what until you have fetched it.
- **The one source that named an ability got it backwards.** SuperSummary called
  Tristan Caine an illusionist; he sees *through* illusions. A confident,
  well-written secondary source stated the opposite of the truth, and only
  cross-checking caught it.

The planning doc cites a "Tristan Cane" typo on the Fandom wiki as evidence of its
unreliability. On the character category page the spelling is correct as of
2026-09-20 — the typo may have been fixed or may sit elsewhere. Do not repeat the
typo claim as current fact; the general caution stands on its own.

## What owner verification does and does not settle

The site owner has read Books 1 and 2. Their answer about **what happens in those
books** is `definitive` and outranks every other source.

That authority does not extend past the text. On publishing industry news,
adaptation status, sales figures or awards, the owner is not a primary source, and
their recollection needs a citation like anything else. This is not pedantry: it
came up immediately in Stage 1, when the owner correctly reported that Amazon had
dropped the adaptation and no source for it could be found. The page was cut
rather than published on private knowledge.

When owner input resolves a queue item, record the verdict, the date, and promote
the claim in the ledger with `owner-verified` in the confidence field.

### Third-party sources: a different question, a different gate

Added 2026-09-21, with `work/reviews.json` and `work/archive/`.

When the owner reads a **review** rather than a book, they are not settling
whether the reviewer was right. They are settling **whether we rendered the
reviewer accurately** — a narrower and more useful check, and the one place
reception writing usually goes wrong. Summarising a mixed review as a warm one is
the failure mode, and no amount of sourcing catches it.

Two consequences:

1. **`owner-read` on a review means the findings match the original**, nothing
   more. The review's tier is unchanged by having been read. A `low`-tier reader
   review that the owner has read is still `low`, and still evidence only of what
   a reader said.
2. **The gate is on publication, not on reading.** An agent may draft from a
   review the owner has not yet read; the *claim* waits for `owner-read`. Gating
   ingestion instead would stall every draft behind the queue, and the pressure
   that creates — write it now, source it later — is the exact failure this
   document exists to prevent. Do not move the gate earlier to feel safer.

### The archive

Raw source text is fetched into `work/archive/`, which is **untracked** apart from
its README. Findings move to `work/reviews.json` as structured fields, and the
wording stays behind.

That split is not only a rights precaution. An agent holding a full review in
context paraphrases closer and closer to the original until the distinctive
judgement arrives in the site's prose wearing the reviewer's phrasing. Keeping raw
text out of the file agents read is a structural guard against that, and it holds
whether or not the repository is private.

**Reader reviews are a sample, and the sample is part of the claim.** Goodreads'
default sort is neither chronological nor random. Record where a review sat and in
what order, and when a page counts them, say what was counted: "of the fourteen
most-visible Goodreads reviews", not "readers say".

## Book 3 restriction

The owner has Books 1 and 2 and can verify against those. *The Atlas Complex*
cannot be verified, so it is limited to what the publisher's own page states, and
its plot page ships as an explicit stub inviting readers back later. Do not write
a Book 3 recap. Do not let Book 3 detail leak into character pages or analysis.

## Citation format on the site

Every factual page carries, in frontmatter, a `sources` array and a `claimKeys`
array referencing ledger IDs. The Astro content schema requires these — see
`04-technical-spec.md`. A factual page without them fails the build.

Rendered pages end with a Sources block listing title, publisher and link for
each source, plus a last-verified date. Analysis pages additionally carry a line
distinguishing interpretation from fact: opinion is free, but it must be visibly
labelled as opinion.

## Self-check before finishing any page

Run this against every page before marking it done:

1. Every sentence stating a fact about the books — does it map to a ledger ID?
2. Any number, name, date or ordering on this page — is it in the ledger, or did
   it arrive while drafting? Anything in the second category is removed.
3. Is any phrasing close to a source's wording? Rewrite it.
4. Does the page state or imply anything about Book 3 beyond the blurb?
5. Would a reader who has finished the books find anything here simply wrong?
6. Is the opinion/fact boundary visible to someone skimming?

Record in the build report any page that failed a check and what you did about it.
