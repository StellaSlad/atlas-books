# Canon Ledger

Every factual claim the site is allowed to make. Written in Stage 1, **before**
any content page. A claim that is not here cannot appear on the site.

Rules are in `docs/02-anti-hallucination-protocol.md`. In short: fetch the source
before writing the entry, paraphrase in your own words, never write an entry from
memory and backfill the URL, and never merge two conflicting sources into one
confident-sounding claim.

**Owner's note:** I have read Books 1 and 2. If an entry looks wrong to me I will
flag it here rather than silently editing the site.

**Stage 1 run:** 2026-09-20. All sources accessed that date.
**Stage 1b:** 2026-09-21. Three reception entries added (`c-039`-`c-041`)
from platform data; those sources accessed 2026-09-21.

---

## Entry template

```
### c-000 — [short label]

**Claim:** [one sentence, in your own words]

**Category:** premise | publication | character | plot | reception | adaptation | author-intent

**Sources:**
- [tier] [Publisher — Title](url) — accessed YYYY-MM-DD — [what specifically it supports]

**Confidence:** publishable | attributed | hedged | queued

**Used on:** [slugs, filled in during Stage 3]

**Notes:** [conflicts, caveats, anything a reader of this ledger should know]
```

## Conventions

- IDs are sequential and never reused, even if an entry is retired.
- `publishable` = definitive/high tier plus an independent corroborator.
- `attributed` = **added during this run.** A statement of what a named person
  said, where the claim *is* the attribution and the source is that person
  speaking directly. One source is sufficient because the site asserts only that
  they said it. The protocol's two-source rule did not anticipate this category;
  see the note under "Protocol amendments" below.
- `hedged` = two independent medium sources; hedge in prose **and** mirror into
  `uncertain-facts.md`.
- `queued` = not publishable. Lives in `uncertain-facts.md` until resolved.

## Source reachability, this run

| Source | Result |
| --- | --- |
| Wikipedia (both pages) | Fetched |
| Macmillan academic (*The Atlas Six*) | Fetched |
| Pan Macmillan (*The Atlas Complex*) | Fetched — one field looks corrupt, see `uf-009` |
| Publishers Weekly | Fetched |
| Locus | HTTP 403 to the fetcher; retrieved via browser |
| Olivie Blake interview (In Between Drafts) | Fetched |
| SuperSummary | HTTP 429 to the fetcher; retrieved via browser (free portion only — the guide is paywalled) |
| Fandom wiki | HTTP 402 to the fetcher; retrieved via browser |
| Recaptains | Fetched |

## Protocol amendments this run surfaced

1. **The source table misattributes the Locus review.** It is credited to Gary K.
   Wolfe. The review at that URL is by **Adrienne Martini**, dated 11 May 2022,
   from the April 2022 issue. The URL slug says Wolfe; the byline does not. Cite
   Martini. `docs/02` has been corrected.
2. **The `attributed` tier did not exist and was needed.** Author-intent claims
   from the interview are single-source by nature. Rather than stretch the
   two-source rule or drop the interview material — which is the strongest
   content on the site — intent claims are published as explicit attributions.
3. **The source table had no room for a platform's data about itself.** Added
   2026-09-21. Goodreads is listed as `low`, "usable only to describe *what
   readers say*, never as a fact about the text" — written with reader opinion in
   mind. It does not cover the Goodreads Choice Awards, which Goodreads runs, or
   the rating counts Goodreads computes. On those, Goodreads is the primary
   record and nothing else can outrank it. Splitting the row rather than raising
   it keeps the original restriction exactly where it belongs: on claims about
   the books. See `c-039` and `c-041`, and the amended row in `docs/02`.

---

## Entries

### c-001 — The Society's recruitment cycle

**Claim:** Once every ten years, six exceptionally capable magicians are selected
as candidates for the Alexandrian Society.

**Category:** premise

**Sources:**
- `high` [Macmillan — The Atlas Six](https://academic.macmillan.com/academictrade/9781250854544/theatlassix) — 2026-09-20 — official blurb, "each decade... six most uniquely talented"
- `high` [Publishers Weekly — review](https://publishersweekly.com/9781250854513) — 2026-09-20 — six medeians initiated per cycle
- `high` [Locus — Adrienne Martini review](https://locusmag.com/2022/05/gary-k-wolfe-reviews-the-atlas-six-by-olivie-blake/) — 2026-09-20 — "every ten years, six magic users are chosen"
- `medium-high` [SuperSummary](https://www.supersummary.com/the-atlas-six/summary/) — 2026-09-20 — every 10 years

**Confidence:** publishable

**Used on:** —

**Notes:** Four sources, three High, independent of one another. Safe.

---

### c-002 — Five are initiated; the sixth dies

**Claim:** Only five of the six candidates are ultimately initiated, and the
sixth is killed rather than merely dismissed.

**Category:** premise

**Sources:**
- `high` [Locus — Martini](https://locusmag.com/2022/05/gary-k-wolfe-reviews-the-atlas-six-by-olivie-blake/) — 2026-09-20 — sixth is made redundant and killed by the other five
- `high` [Publishers Weekly](https://publishersweekly.com/9781250854513) — 2026-09-20 — at the end they must eliminate one of their number
- `medium-high` [SuperSummary](https://www.supersummary.com/the-atlas-six/summary/) — 2026-09-20 — for five to be initiated the sixth must die
- `medium` [Recaptains](https://recaptains.co.uk/2022/09/the-atlas-six-by-olivie-blake/) — 2026-09-20 — elimination turns out to mean killing

**Confidence:** publishable

**Used on:** —

**Notes:** This is the premise the whole site rests on, so it is worth stating
that it is the best-corroborated claim in the ledger.

**Sequencing settled 2026-09-20, owner-verified against Book 1 (`definitive`):**
**the elimination happens first, and the remaining five are initiated after.**

This resolves `uf-005` in Locus's favour. Publishers Weekly's phrasing — six
"initiated" and then eliminating one — is misleading about the order, and is the
looser wording of the two despite both being High tier. A useful reminder that
High tier means the source is edited, not that every clause in it is precise.

Write the order explicitly now; it is no longer something to work around. It
matters for `/analysis/the-elimination-mechanic`, because what the six agree to is
a year of candidacy ending in a killing, not membership they might lose.

**EMBARGOED — do not publish on any Tier 1 page.** The owner adds that this
particular cycle does not follow the rule: Libby disappears rather than being
killed. That is the Book 1 ending, it is a major spoiler, and it partially
answers `uf-008`. It does not belong anywhere outside a page explicitly tagged
`spoilerLevel: book1` with the banner above the fold. The elimination essay
describes how the mechanic is *supposed* to work and stops there.

---

### c-003 — One year of study in the Society's house

**Claim:** The candidates spend a year living and studying together at the
Society's residence before the decision.

**Category:** premise

**Sources:**
- `high` [Publishers Weekly](https://publishersweekly.com/9781250854513) — 2026-09-20 — one year in the mansion headquarters
- `medium-high` [SuperSummary](https://www.supersummary.com/the-atlas-six/summary/) — 2026-09-20 — over a year, living in the Society's house
- `medium` [Recaptains](https://recaptains.co.uk/2022/09/the-atlas-six-by-olivie-blake/) — 2026-09-20 — one year together to qualify

**Confidence:** publishable

---

### c-004 — The Society and the Library of Alexandria

**Claim:** The Alexandrian Society controls the surviving archives of the Library
of Alexandria, and is the only body with access to them.

**Category:** premise

**Sources:**
- `high` [Publishers Weekly](https://publishersweekly.com/9781250854513) — 2026-09-20 — alone has access to the reborn Library and its knowledge
- `medium-high` [SuperSummary](https://www.supersummary.com/the-atlas-six/summary/) — 2026-09-20 — secretly keeping the archives

**Confidence:** publishable

**Notes:** SuperSummary adds that the Library faked its own destruction to escape
human greed. That detail is single-source — see `uf-016`. Do not include it.

---

### c-005 — "Medeian" is the in-world term

**Claim:** The books call magicians of the highest calibre *medeians*.

**Category:** premise

**Sources:**
- `high` [Publishers Weekly](https://publishersweekly.com/9781250854513) — 2026-09-20 — "six young medeians, the most magically adept"
- `medium-high` [SuperSummary](https://www.supersummary.com/the-atlas-six/summary/) — 2026-09-20 — medeians wield specialised magic

**Confidence:** publishable

---

### c-006 — Libby Rhodes

**Claim:** Libby Rhodes is one of the six, and a physicist — a medeian who
manipulates matter.

**Category:** character

**Sources:**
- `high` [Publishers Weekly](https://publishersweekly.com/9781250854513) — 2026-09-20 — name and physicist
- `high` [Macmillan](https://academic.macmillan.com/academictrade/9781250854544/theatlassix) — 2026-09-20 — name, exact spelling, in the official blurb
- `high` [In Between Drafts interview](https://inbetweendrafts.com/olivie-blake-interview-the-atlas-six-and-the-atlas-paradox-author-talks-her-characters-the-tv-show-and-more/) — 2026-09-20 — author refers to Libby throughout
- `medium-high` SuperSummary; `medium` Recaptains — 2026-09-20 — physicist

**Confidence:** publishable

---

### c-007 — Nico de Varona

**Claim:** Nico de Varona is one of the six, and a physicist alongside Libby.

**Category:** character

**Sources:**
- `high` [Publishers Weekly](https://publishersweekly.com/9781250854513) — 2026-09-20 — "Nicolás Ferrer de Varona", physicist
- `high` [Macmillan](https://academic.macmillan.com/academictrade/9781250854544/theatlassix) — 2026-09-20 — both "Nicolás Ferrer de Varona" and "Nico de Varona"
- `medium-high` SuperSummary; `medium` Recaptains — 2026-09-20 — Nico, physicist

**Confidence:** publishable

**Notes:** Two name forms are both publisher-attested. Which to use as the page
title is a style decision, not a fact question — `uf-003`.

---

### c-008 — Reina Mori

**Claim:** Reina Mori is one of the six, and a naturalist.

**Category:** character

**Sources:**
- `high` [Publishers Weekly](https://publishersweekly.com/9781250854513) — 2026-09-20 — name and naturalist
- `medium-high` SuperSummary — 2026-09-20 — Reina, naturalist
- `medium` Recaptains — 2026-09-20 — naturalist
- `medium` [Fandom wiki](https://the-atlas-six.fandom.com/wiki/Category:Characters) — 2026-09-20 — spelling corroboration only

**Confidence:** publishable

**Notes:** Full-name spelling rests on PW alone among High sources. It is the
weakest of the six name entries; flagged in `uf-004`.

---

### c-009 — Parisa Kamali

**Claim:** Parisa Kamali is one of the six, and a telepath.

**Category:** character

**Sources:**
- `high` [Publishers Weekly](https://publishersweekly.com/9781250854513) — 2026-09-20 — name and telepath
- `high` [In Between Drafts interview](https://inbetweendrafts.com/olivie-blake-interview-the-atlas-six-and-the-atlas-paradox-author-talks-her-characters-the-tv-show-and-more/) — 2026-09-20 — author names Parisa
- `medium-high` SuperSummary; `medium` Recaptains — 2026-09-20 — telepath

**Confidence:** publishable

---

### c-010 — Callum Nova

**Claim:** Callum Nova is one of the six, and an empath — able to influence other
people's emotions.

**Category:** character

**Sources:**
- `high` [Publishers Weekly](https://publishersweekly.com/9781250854513) — 2026-09-20 — name and empath
- `high` [In Between Drafts interview](https://inbetweendrafts.com/olivie-blake-interview-the-atlas-six-and-the-atlas-paradox-author-talks-her-characters-the-tv-show-and-more/) — 2026-09-20 — author names Callum
- `medium-high` SuperSummary; `medium` Recaptains — 2026-09-20 — empath, manipulates emotions

**Confidence:** publishable

---

### c-011 — Tristan Caine

**Claim:** Tristan Caine is one of the six. His ability is to see through
illusions — to perceive what is actually there.

**Category:** character

**Sources:**
- `high` [Publishers Weekly](https://publishersweekly.com/9781250854513) — 2026-09-20 — "sees through illusions"
- `high` [In Between Drafts interview](https://inbetweendrafts.com/olivie-blake-interview-the-atlas-six-and-the-atlas-paradox-author-talks-her-characters-the-tv-show-and-more/) — 2026-09-20 — author names Tristan
- `medium` [Recaptains](https://recaptains.co.uk/2022/09/the-atlas-six-by-olivie-blake/) — 2026-09-20 — can see through illusions
- `medium` [Fandom wiki](https://the-atlas-six.fandom.com/wiki/Category:Characters) — 2026-09-20 — spelling "Tristan Caine"

**Confidence:** `definitive` — **owner-verified against Book 1, 2026-09-20**

**Notes:** **SuperSummary is wrong.** It calls Tristan an illusionist, roughly the
opposite ability. PW (High) and Recaptains (Medium) agreed against it, and the
owner has now confirmed from Book 1 that the ability is seeing through illusions —
perceiving what is actually there rather than what he is being shown. Resolves
`uf-001`.

Treat this as a standing caution about SuperSummary on character detail: it is the
only source in the set that got a headline ability backwards.

**Embargoed — do not publish:** Recaptains also says Tristan is "able to see
time". The owner confirms there is something to this, but it is a **later-book
reveal and a major spoiler**. It is not part of his ability description, does not
appear on any Tier 1 page, and if it is ever used it needs `spoilerLevel: book2`
or higher plus spoiler-gated presentation. See `uf-002`.

Sourcing note: Recaptains leaked that reveal inside a page billed as a *Book 1*
recap. Downgrade trust in its spoiler discipline accordingly.

Separately: the planning doc cites the Fandom wiki's "Tristan Cane" typo. On the
character category page today the spelling is correct. The typo may have been
fixed or may sit on another page. Either way the caution stands, and PW is the
authority here — see `uf-017`.

---

### c-012 — Atlas Blakely

**Claim:** Atlas Blakely is the Society's Caretaker, and the person who recruits
the six.

**Category:** character

**Sources:**
- `high` [Pan Macmillan — The Atlas Complex](https://www.panmacmillan.com/authors/olivie-blake/the-atlas-complex/9781529095395) — 2026-09-20 — names Atlas Blakely and the Caretaker role
- `high` [Locus — Martini](https://locusmag.com/2022/05/gary-k-wolfe-reviews-the-atlas-six-by-olivie-blake/) — 2026-09-20 — caretaker Atlas Blakely, hidden agenda
- `medium-high` SuperSummary; `medium` Recaptains — 2026-09-20 — Caretaker who recruits them

**Confidence:** publishable

**Notes:** That he has an agenda of his own is stated by Locus (High) and Pan
Macmillan's own blurb (High), so the *existence* of a hidden agenda is publishable
on an ungated page.

**Updated 2026-09-20: the content of the plan is now known.** Per `c-037`
(owner-verified), Atlas and Ezra Fowler were initiated in the same cohort, became
best friends, and resolved to bring the Society down by causing something like a
big bang and remaking the world from nothing. Ezra later betrayed him.

This is Book 1 ending material. It may appear **only** behind a spoiler gate or
drawer, never in a page summary, a meta description or an index listing.

---

### c-013 — Ezra Fowler

**Claim:** Ezra Fowler is a named character connected to Libby.

**Category:** character

**Sources:**
- `high` [Macmillan](https://academic.macmillan.com/academictrade/9781250854544/theatlassix) — 2026-09-20 — name appears on the publisher page
- `medium-high` SuperSummary; `medium` Recaptains — 2026-09-20 — accounts differ, see notes

**Confidence:** queued

**Notes:** The only publishable part is the name. SuperSummary says he posed as
Libby's boyfriend; Recaptains says he is a former initiate who faked his death.
Both say he manipulates time and removes Libby. These are major Book 1 spoilers
resting on medium sources that disagree. Held entirely — `uf-007`.

---

### c-014 — Self-publication

**Claim:** *The Atlas Six* was self-published in 2020 before any publisher picked
it up.

**Category:** publication

**Sources:**
- `high` [Wikipedia — The Atlas Six](https://en.wikipedia.org/wiki/The_Atlas_Six) — 2026-09-20 — self-published via Kindle Direct Publishing, early 2020
- `high` [Locus — Martini](https://locusmag.com/2022/05/gary-k-wolfe-reviews-the-atlas-six-by-olivie-blake/) — 2026-09-20 — self-published January 2020, 383pp

**Confidence:** publishable

---

### c-015 — Tor acquisition and revised edition

**Claim:** Tor Books acquired the novel after a seven-way auction and published a
revised, expanded edition in March 2022.

**Category:** publication

**Sources:**
- `high` [Wikipedia — The Atlas Six](https://en.wikipedia.org/wiki/The_Atlas_Six) — 2026-09-20 — seven-way auction, Tor, revised edition March 2022
- `high` [Locus — Martini](https://locusmag.com/2022/05/gary-k-wolfe-reviews-the-atlas-six-by-olivie-blake/) — 2026-09-20 — Tor edition March 2022, described as expanded and revised

**Confidence:** publishable

**Notes:** Wikipedia also says Tor republished in 2021; Locus dates the Tor
edition to March 2022. Both can be true across a hardcover/paperback sequence.
Don't state a single definitive "the Tor edition came out on X" — see `uf-010`.

---

### c-016 — Trilogy titles and order

**Claim:** The trilogy runs *The Atlas Six*, *The Atlas Paradox* (2022), *The
Atlas Complex* (January 2024).

**Category:** publication

**Sources:**
- `high` [Wikipedia — The Atlas Six](https://en.wikipedia.org/wiki/The_Atlas_Six) — 2026-09-20 — all three with dates
- `high` [Wikipedia — Olivie Blake](https://en.wikipedia.org/wiki/Olivie_Blake) — 2026-09-20 — same three
- `high` [Pan Macmillan](https://www.panmacmillan.com/authors/olivie-blake/the-atlas-complex/9781529095395) — 2026-09-20 — Complex 9 January 2024, names the other two as the series

**Confidence:** publishable

**Notes:** The two Wikipedia pages are not fully independent of each other. Pan
Macmillan is the independent corroborator that makes this solid.

---

### c-017 — Sacred Hospitality

**Claim:** There is an Atlas short story, *Sacred Hospitality*, published in 2022
and numbered 0.5 in the series.

**Category:** publication

**Sources:**
- `high` [Wikipedia — Olivie Blake](https://en.wikipedia.org/wiki/Olivie_Blake) — 2026-09-20 — title, 2022, The Atlas #0.5, set before the novel
- `high` [Pan Macmillan Australia](https://www.panmacmillan.com.au/9781761264375/) — 2026-09-20 — publisher listing for the short story

**Confidence:** publishable; placement **owner-verified 2026-09-20**

**Notes:** *Sacred Hospitality* is a **prequel to the trilogy** — owner-confirmed.
The 0.5 numbering reflects story chronology, and it can be listed as an optional
starting point on `/guides/reading-order` rather than as a between-books extra.
Resolves `uf-006`.

Two things for the reading-order page: it is bundled into some editions of *The
Atlas Six*, so readers may already own it without realising; and since it was
published in 2022, between Books 1 and 2, readers who followed the series as it
released will have met it in a different position. Say both.

---

### c-018 — Bestseller status

**Claim:** *The Atlas Six* was a *New York Times* bestseller.

**Category:** reception

**Sources:**
- `high` [Wikipedia — The Atlas Six](https://en.wikipedia.org/wiki/The_Atlas_Six) — 2026-09-20 — debuted at number three
- `high` [Macmillan](https://academic.macmillan.com/academictrade/9781250854544/theatlassix) — 2026-09-20 — "instant New York Times bestseller"

**Confidence:** publishable as "a New York Times bestseller"

**Notes:** The **specific placing** (number three) is single-source and is a
number, which the protocol treats as high-risk by default. State the bestseller
fact, not the rank. `uf-012`.

---

### c-019 — Adult, not young adult

**Claim:** The Atlas books are adult fiction. Blake publishes young adult work
under her legal name, Alexene Farol Follmuth, which is a separate line.

**Category:** publication

**Sources:**
- `high` [Wikipedia — Olivie Blake](https://en.wikipedia.org/wiki/Olivie_Blake) — 2026-09-20 — adult speculative fiction as Blake; YA as Follmuth
- `high` [Macmillan](https://academic.macmillan.com/academictrade/9781250854544/theatlassix) — 2026-09-20 — dark academia fantasy, adult trade imprint

**Confidence:** publishable

**Notes:** **SuperSummary calls it a young adult novel.** The protocol predicted
this conflict and it is confirmed. Do not repeat the YA label. This is worth a
paragraph on `/guides/new-reader-guide`: the mislabelling is common, and the
books carry content warnings for domestic abuse, sexual assault and suicide
(SuperSummary, medium-high, single source — treat the existence of heavy content
as reportable, the specific list as `uf-018`).

---

### c-020 — Screen adaptation

**Claim:** Amazon Studios announced in late 2021 that it is developing a
television series with Brightstar, with Blake involved.

**Category:** adaptation

**Sources:**
- `high` [Wikipedia — The Atlas Six](https://en.wikipedia.org/wiki/The_Atlas_Six) — 2026-09-20 — Amazon Studios, rights reported December 2021, Brightstar, Blake executive producing
- `high` [Wikipedia — Olivie Blake](https://en.wikipedia.org/wiki/Olivie_Blake) — 2026-09-20 — same
- `high` [In Between Drafts interview](https://inbetweendrafts.com/olivie-blake-interview-the-atlas-six-and-the-atlas-paradox-author-talks-her-characters-the-tv-show-and-more/) — 2026-09-20 — independently confirms a series in early creative development

**Confidence:** publishable **only as a dated December 2021 announcement**, never
in the present tense

**Notes:** Every source here is from 2021–2022. It is now September 2026, so
"a series is in development" is four years stale.

**The owner reports that Amazon has since dropped the deal.** That is very likely
correct, but as of this run it is **unsourced**. Searches surfaced only the
original December 2021 announcements (Deadline, Reactor, Collider) and nothing
about a cancellation. Blake's own series page does not mention an adaptation at
all — a weak negative signal, not a citation.

Consequence for the site: it may state what was announced in December 2021 and
when. It may **not** say the series is in development (probably false), and it may
**not** say it was cancelled (probably true, but uncitable). `/news/adaptation`
stays held. `uf-014` remains open.

---

### c-021 — How the publisher positions the book

**Claim:** Macmillan's own copy pitches it as *The Secret History* meets *The
Umbrella Academy*.

**Category:** reception

**Sources:**
- `high` [Macmillan](https://academic.macmillan.com/academictrade/9781250854544/theatlassix) — 2026-09-20 — the comparison appears in publisher copy

**Confidence:** attributed

**Notes:** Single-source, but the claim is "the publisher says this", and the
publisher is the source. Attribute explicitly. Directly supports
`/compared/the-secret-history`.

---

### c-022 — TikTok and the book's success

**Claim:** The book found its audience on TikTok before mainstream publication.

**Category:** reception

**Sources:**
- `high` [Wikipedia — The Atlas Six](https://en.wikipedia.org/wiki/The_Atlas_Six) — 2026-09-20 — BookTok sensation, cult following
- `high` [Locus — Martini](https://locusmag.com/2022/05/gary-k-wolfe-reviews-the-atlas-six-by-olivie-blake/) — 2026-09-20 — first caught readers' imaginations on TikTok
- `medium-high` SuperSummary — 2026-09-20 — gained acclaim on TikTok

**Confidence:** publishable

---

### c-023 — Blake on why removing one of six destabilises the group

**Claim:** Blake has said the elimination targets six specifically because a
hexagon is a naturally strong shape and a five-sided figure is not.

**Category:** author-intent

**Sources:**
- `high` [In Between Drafts interview](https://inbetweendrafts.com/olivie-blake-interview-the-atlas-six-and-the-atlas-paradox-author-talks-her-characters-the-tv-show-and-more/) — 2026-09-20 — author's own words

**Confidence:** attributed

**Notes:** The single most useful thing found in this run. It is a direct authorial
gloss on the mechanic that `/analysis/the-elimination-mechanic` is built around,
and no competing fan page appears to use it. Attribute to Blake every time.

---

### c-024 — Blake on Libby as a deliberate archetype

**Claim:** Blake has said Libby was built as a classic fantasy hero on purpose,
to show what that path does to such a person, and describes her corruption arc as
already underway; removing Libby removes the group's moral compass.

**Category:** author-intent

**Sources:**
- `high` [In Between Drafts interview](https://inbetweendrafts.com/olivie-blake-interview-the-atlas-six-and-the-atlas-paradox-author-talks-her-characters-the-tv-show-and-more/) — 2026-09-20

**Confidence:** attributed

**Notes:** Anchors `/analysis/is-anyone-meant-to-be-likeable`. Note that this
touches Book 2 territory — tag any page using it `spoilerLevel: book2`.

---

### c-025 — Blake on genre

**Claim:** Blake has described the books as essentially psychological thrillers.

**Category:** author-intent

**Sources:**
- `high` [In Between Drafts interview](https://inbetweendrafts.com/olivie-blake-interview-the-atlas-six-and-the-atlas-paradox-author-talks-her-characters-the-tv-show-and-more/) — 2026-09-20

**Confidence:** attributed

**Notes:** Useful against PW's observation that the book is cerebral rather than
action-driven — the author and the trade reviewer are describing the same quality
from opposite sides. Good spine for `/analysis/what-dark-academia-actually-means`.

---

### c-026 — Blake on the cast as a colour wheel

**Claim:** Blake has described the characters as shades on a colour wheel, each
requiring its equal and opposite.

**Category:** author-intent

**Sources:**
- `high` [In Between Drafts interview](https://inbetweendrafts.com/olivie-blake-interview-the-atlas-six-and-the-atlas-paradox-author-talks-her-characters-the-tv-show-and-more/) — 2026-09-20

**Confidence:** attributed

---

### c-027 — Blake on romance in the series

**Claim:** Blake has said the books are not romantic fiction but the romances are
critical, and that every character is in love with the others to some degree. She
has also said Callum is demisexual, and has declined to define the relationship
between Tristan and Callum.

**Category:** author-intent

**Sources:**
- `high` [In Between Drafts interview](https://inbetweendrafts.com/olivie-blake-interview-the-atlas-six-and-the-atlas-paradox-author-talks-her-characters-the-tv-show-and-more/) — 2026-09-20

**Confidence:** attributed

**Notes:** Handle with care. The author explicitly declined to settle the
Tristan/Callum question, so the site must not settle it either — report the
declining, not a reading. The demisexuality statement is the author's and should
be attributed to her, not asserted as a bare fact about the text.

---

### c-028 — PW's critical assessment

**Claim:** Trade review response noted the book favours cerebral and emotional
beats over action, and judged its appeal strongest for readers who already like
dark academia.

**Category:** reception

**Sources:**
- `high` [Publishers Weekly](https://publishersweekly.com/9781250854513) — 2026-09-20
- `high` [Locus — Martini](https://locusmag.com/2022/05/gary-k-wolfe-reviews-the-atlas-six-by-olivie-blake/) — 2026-09-20 — broadly positive, calls it compulsively readable

**Confidence:** publishable

**Notes:** The two reviews differ in enthusiasm, which is itself worth reporting
honestly on `/guides/new-reader-guide` rather than cherry-picking the warmer one.

---

### c-029 — Academic gatekeeping in *The Atlas Paradox*

**Claim:** In *The Atlas Paradox*, Libby Rhodes encounters two scientists from an
earlier era who take pride in the severity of their examinations and in the
number of students who fail them.

**Category:** plot

**Sources:**
- `definitive` The Atlas Paradox — owner-verified against the text, 2026-09-20 — the scene and the attitude expressed in it

**Confidence:** definitive — owner-verified

**Used on:** `/analysis/how-realistically-does-it-show-academics`

**Notes:** First entry sourced to the primary text rather than to the web. The
owner has read Books 1 and 2 and the protocol ranks that above every other
source, so no corroboration is required or available — no High-tier web source
covers Book 2 at scene level, which is exactly the coverage gap the protocol
predicted.

Recorded at the level of detail supplied and no further. **Do not add the
scientists' names, the circumstances of the meeting, or anything about how Libby
comes to be there** — none of that was stated, and inventing it is precisely what
the ledger exists to prevent.

Book 2 material, so any page using it is `spoilerLevel: book2` and gated.

The owner's reading of the scene — that pride in failure rates mistakes
gatekeeping for rigour — is interpretation rather than plot fact, and is presented
as argument on the page, not as a claim about what the text says.

---

## Comparison books

Added 2026-09-20. These describe *other* books, and the same rule applies: the
site states only what a High-tier source says. Neither the owner nor the drafting
agent has read these four, so the comparison pages argue about **structure,
premise and documented reception** and say so, rather than affecting the intimacy
of a reader who has finished them.

### c-030 — The Secret History (Donna Tartt, 1992)

**Claim:** Six Classics students at a small elite Vermont college are selected by
their professor, Julian Morrow, on intellect, connections and wealth. It is an
inverted detective story: the killing of Bunny Corcoran and the identity of those
responsible are given at the outset, and the book then shows how it happened. It
is credited with originating dark academia.

**Sources:** `high` [Wikipedia — The Secret History](https://en.wikipedia.org/wiki/The_Secret_History) — 2026-09-20. Corroborated for the comp-title framing by `high` Macmillan (`c-021`).

**Confidence:** publishable

**Notes:** The structural parallel is exact enough to be worth stating plainly:
**six people, chosen by a gatekeeper, and a death inside the group.** That is not
a vibes comparison, and it is the strongest comparison page available.

### c-031 — If We Were Villains (M. L. Rio, 2017)

**Claim:** Seven fourth-year acting students at a classical conservatory live
together; a student named Richard dies suspiciously and the group conceals it as
an accident. Framed as a retrospective confession — Oliver Marks recounts it to a
detective on release after ten years in prison. Reception was mixed; the *New York
Times* called it at once good and bad, Kirkus melodramatic and suspenseful.
Frequently compared to *The Secret History*.

**Sources:** `high` [Wikipedia — If We Were Villains](https://en.wikipedia.org/wiki/If_We_Were_Villains) — 2026-09-20

**Confidence:** publishable

**Notes:** Report the mixed reception honestly; a comparison page that oversells a
book it has not read is worse than no page.

### c-032 — Ninth House (Leigh Bardugo, 2019)

**Claim:** Set at Yale, where eight secret societies practise occult magic. Galaxy
"Alex" Stern — a twenty-year-old high school dropout and trauma survivor who can
see ghosts — is offered a full ride and recruited into Lethe, the ninth house,
which polices the others. Won the 2020 Goodreads Choice Award for Fantasy.

**Sources:** `high` [Wikipedia — Ninth House](https://en.wikipedia.org/wiki/Ninth_House) — 2026-09-20

**Confidence:** publishable

**Notes:** Closest of the four on *institutional magic*. The page's own URL is
`/wiki/Ninth_House`; `/wiki/Ninth_House_(novel)` returns 404.

The sharp contrast: Alex is an outsider admitted **because** of an ability nobody
else has, and placed there to watch the societies. The Atlas six are competing to
get **into** one. Wikipedia does not identify themes, so do not assert any.

### c-033 — The Umbrella Academy (Gerard Way and Gabriel Bá, 2007)

**Claim:** A Dark Horse comics series. Forty-three superpowered infants are born
simultaneously to unconnected women; Sir Reginald Hargreeves, an extraterrestrial
in disguise, adopts seven and trains them as superheroes against an unspecified
apocalypse. His harsh training causes lasting psychological damage. The team
disbands and reunites as adults after his death, when one sibling becomes a
supervillain. Won the 2007 Eisner Award for Best Limited Series. Described as
absurdist superhero work mixing science fantasy, magical realism, black comedy and
absurdism. Adapted by Netflix, premiering February 2019, four seasons through 2024.

**Sources:** `high` [Wikipedia — The Umbrella Academy](https://en.wikipedia.org/wiki/The_Umbrella_Academy) — 2026-09-20. `high` Macmillan (`c-021`) for its status as the publisher's own comp title.

**Confidence:** publishable

**Notes:** Half of Macmillan's own pitch, so this page has a sourced reason to
exist that the others do not.

**It is a comic, not a novel** — state that early, because a reader arriving from
the Netflix series may not know, and a comparison page that blurs the two is
useless.

Do not assert that Hargreeves numbers the children, or any detail of the
adaptation's plot. Neither was stated by the source consulted.

---

### c-034 — Dalton Ellery

**Claim:** Dalton Ellery is a member of the Alexandrian Society, initiated in an
earlier cycle. His specialism is **animation**: animators bring inanimate objects
to life, or generate complex, life-like physical copies. This is distinct from
illusion, which deceives the senses, and from the physicists' manipulation of
matter, which alters things that already exist.

He keeps his distance from the initiates, with the exception of Parisa Kamali. The
others largely find him dull; she knows otherwise. Something in his mind is
fractured, and it affects both him and what is around him. He may be haunted by
what initiation required of him.

The archives never refuse him material. His research concerns the foundations of
life and creation through magic, extending to theories about gods.

Parisa uses sex with him as a route into his mind, to extract what he knows. He is
aware of this and continues regardless. He is most likely in love with her, and it
is not returned.

**Category:** character

**Sources:**
- `definitive` The Atlas Six / The Atlas Paradox — owner-verified against the text, 2026-09-20

**Confidence:** definitive — owner-verified

**Used on:** `/characters/dalton-ellery`

**Notes:** Resolves `uf-019`. Second entry sourced to the primary text rather than
the web, and the first substantial one — no web source in the table covers Dalton
at all beyond a name on the Fandom character list.

**Animation is a new specialism** not previously in the ledger, and it is a useful
one: it sharpens the distinction `c-011` already rests on, since Tristan sees
through illusions and Dalton makes things that are not illusions at all.

**Spoiler scope.** The fractured mind, what initiation cost him, and the Parisa
dynamic are all reveals. Any page using them is at least `spoilerLevel: book1`
and therefore gated. Do not summarise them on an ungated index page.

**Recorded at the level of detail supplied and no further.** Do not invent which
cycle he was initiated in, what specifically he had to do, what the fracture is,
or what the archives have given him. None of that was stated.

---

### c-035 — Gideon Drake

**Claim:** Gideon Drake is Nico de Varona's best friend. His mother is Eilif, a
mermaid; his father is an unnamed satyr, and Gideon assumes he has paternal
half-siblings around the world whom that father ignores. He grew up in Cape
Breton, Nova Scotia.

His parentage gives him the ability to travel through dreams. It also leaves him
unable to anchor himself to the waking world; Nico does that for him, and calls
him "his problem". Nico has repeatedly risked himself for Gideon — the first time
Nico changed from human to falcon was for him, and that transformation killed
Nico, whose magic was strong enough to sustain him through it. Nico does not know
this.

After Nico enters the Society they stay in contact through Nico's dreams and by
text message.

**Category:** character

**Sources:**
- `definitive` The Atlas Six / The Atlas Paradox — owner-verified against the text, 2026-09-20

**Confidence:** definitive — owner-verified

**Used on:** `/characters/gideon-drake`

**Notes:** Resolves `uf-021`.

**The falcon detail is masked inline** on the page even though the page is already
gated at `book1`. Nico dying in his first transformation, and not knowing it, is a
larger reveal than the rest of the entry and does not belong in a paragraph a
reader might skim.

Do not state which book each element comes from — that was not supplied.

### c-036 — Eilif

**Claim:** Eilif is a mermaid and Gideon Drake's mother. She makes deals: Gideon
obtained Nico's location from her in exchange for a promise, which she later
called in.

**Category:** character

**Sources:**
- `definitive` The Atlas Paradox — owner-verified against the text, 2026-09-20

**Confidence:** definitive — owner-verified

**Used on:** `/characters/gideon-drake`

**Notes:** Resolves `uf-022`. Handled as a mention on Gideon's page rather than a
page of her own — there is not enough to justify one, and the owner asked for a
mention.

**Spelling is owner-supplied and has not been cross-checked** against the text or
any web source; no source in the table mentions her at all. Worth confirming
before it appears anywhere prominent.

The terms of her deal are Book 2 material and live behind the spoiler drawer on
Gideon's page.

---

### c-037 — Ezra Fowler

**Claim:** Ezra Fowler is Libby Rhodes's boyfriend and a researcher at the New
York University for Magical Arts (NYUMA). As a medeian he is mediocre. When Libby
takes a short break from the Society he asks what she is doing; she is forbidden
to tell him, and they fight.

**Book 1 ending.** Ezra abducts Libby into 1989. He was initiated in the same
cohort as Atlas Blakely and the two became best friends; together they resolved to
bring the Society down by causing something like a big bang and remaking the world
from nothing. Ezra then betrayed Atlas. He takes Libby because he believes Atlas's
plan cannot work without her, and allies himself with the Society's other enemies.

**Category:** character, plot

**Sources:**
- `definitive` The Atlas Six — owner-verified against the text, 2026-09-20
- `medium` [Fandom wiki](https://the-atlas-six.fandom.com/wiki/Category:Characters) — 2026-09-20 — corroborates the university's name as the New York University for Magical Arts (NYUMA), which the owner supplied but was unsure of

**Confidence:** definitive — owner-verified

**Used on:** `/characters/ezra-fowler`

**Notes:** Supersedes `c-013`, which held only the name, and resolves `uf-007`,
`uf-023` and the bulk of `uf-008`.

**This explains why the two medium sources contradicted each other.** SuperSummary
had him posing as Libby's boyfriend and acting as Atlas's accomplice; Recaptains
had him a former initiate who faked his death and took Libby to keep her safe.
Each caught part of it and inferred the rest. The relationship was real, and by
the end he is a defector rather than an accomplice. A good demonstration of why
two disagreeing medium sources are not averaged into a confident middle.

**It also resolves what Atlas is working toward** — see the note added to `c-012`.

The abduction, the shared cohort and the plan are all Book 1 ending material and
live behind a spoiler drawer.

---

### c-038 — Published translations

**Claim:** *The Atlas Six* has been published in German, Spanish and Italian.

- **German** — *The Atlas Six: Wissen ist tödlich*, FISCHER Tor (S. Fischer
  Verlage), 28 September 2022, ISBN 978-3-596-70763-8. Translated by Heide Franck
  and Alexandra Jordan.
- **Spanish** — *Los seis de Atlas*, Umbriel (Ediciones Urano), April 2022,
  ISBN 9788416517817.
- **Italian** — *The Atlas Six*, Sperling & Kupfer (Mondadori), ISBN
  9788855442176.

**Category:** publication

**Sources:**
- `high` [FISCHER Tor](https://www.fischerverlage.de/buch/olivie-blake-the-atlas-six-9783596707638) — 2026-09-20 — German title, imprint, date, ISBN, both translators
- `high` [Umbriel](https://www.umbrieleditores.com/los-seis-de-atlas) — 2026-09-20 — Spanish title, imprint, date, ISBNs
- `high` [Sperling & Kupfer](https://www.sperling.it/libri/the-atlas-six-olivie-blake) — 2026-09-20 — Italian title, imprint, ISBN

**Confidence:** publishable

**Notes:** The owner supplied these and was right on all three publishers. Two
corrections came out of checking, which is why they were checked — this is
industry metadata, not a book fact, so owner knowledge is not `definitive` here.
Same rule that stopped the adaptation page (`uf-014`).

1. **The Italian subtitle.** The owner had *Il potere è preso*. The publisher's
   own page carries **no subtitle** for book one; retailer listings for an earlier
   ISBN (9788820073190) show *Conoscere è spargere sangue*. Neither is published
   on the site. *Il potere è preso* may well belong to a later volume — unverified.
2. **Italian dates differ by edition.** The publisher lists 2023 for
   9788855442176; retailers show 2022 for 9788820073190. Different printings, so
   no single date is stated.

**Translators are only published where a publisher named them.** Fischer names
both German translators. Umbriel and Sperling do not name theirs on the pages
fetched; retailer listings credit Natalia Navarro Díaz (Spanish) and Roberta
Verde (Italian), but retailers are not in the source table.


---

## Stage 1b — added 2026-09-21

Three entries about *platform data*: facts about Goodreads rather than facts
about the text. See amendment 3 under "Protocol amendments" above for why the
source table needed extending before these could be written.

---

### c-039 — Goodreads Choice Award nomination

**Claim:** *The Atlas Six* was a nominee in the Fantasy category of the 2022
Goodreads Choice Awards. It did not win; *House of Sky and Breath* by Sarah J.
Maas took the category.

**Category:** reception

**Sources:**
- `definitive` [Goodreads — Best Fantasy 2022](https://www.goodreads.com/choiceawards/best-fantasy-books-2022) — 2026-09-21 — the book appears in the Fantasy nominee list; the awarding body is the source for its own award
- `high` [Macmillan](https://academic.macmillan.com/academictrade/9781250854544/theatlassix) — 2026-09-21 — publisher copy reads "A Goodreads Best Fantasy Choice Award Nominee"

**Confidence:** publishable

**Notes:** Raised by the owner, who had it right. Two independent sources, so it
clears the bar without relying on that.

**Say "nominee", never "winner", and always with the year.** The awards run
annually; an undated "Goodreads Choice Award nominee" reads as a current claim.

**The vote count is recorded but not published.** The category page showed 57,401
votes for the book, fourth-highest in a field of twenty. That is one source, it
is a number, and a relative placing among nominees is not something Goodreads
declares — it is inferred from a vote list. Protocol treats both as high-risk.
State the nomination; leave the arithmetic alone.

**Supersedes nothing, but note the neighbour:** `c-018` already carries the
*New York Times* bestseller claim, with the same instruction not to state the
rank. Same shape of problem, same answer.

---

### c-040 — Other accolades in publisher copy

**Claim:** Macmillan's copy for *The Atlas Six* also lists a *Vulture* Best
Fantasy Novel of 2022 selection and an Amazon Best Books of the Year listing.

**Category:** reception

**Sources:**
- `high` [Macmillan](https://academic.macmillan.com/academictrade/9781250854544/theatlassix) — 2026-09-21 — "A Vulture Best Fantasy Novel of 2022", "Amazon.com Best Books of the Year"

**Confidence:** attributed

**Notes:** Publisher marketing describing its own book, which the source table
licenses as `attributed` and nothing more. **Not yet checked against Vulture or
Amazon**, and the Amazon line is incomplete in the copy fetched — a "Best Books
of the Year" listing has a category and often a rank, neither of which is stated.

To upgrade either to publishable, fetch the original list. Until then, if these
appear at all they appear as "the publisher lists it among…", and the *Vulture*
one is the better prospect: an editorial year-end list from a named publication
is checkable, where Amazon's is not reliably archived.

---

### c-041 — Goodreads rating and volume, as a dated snapshot

**Claim:** On 2026-09-21 the Goodreads page for *The Atlas Six* showed an average
rating of 3.53 from 289,686 ratings, with 45,723 written reviews.

**Category:** reception

**Sources:**
- `definitive` [Goodreads — The Atlas Six](https://www.goodreads.com/book/show/50520939-the-atlas-six) — 2026-09-21 — read in a browser: average, rating count, review count and the full star distribution
- owner observation of the same page — 2026-09-21 — the same three figures, arrived at independently

**Confidence:** publishable, rounded and dated. Never as exact integers.

**Star distribution, which is the better fact than the average:**

| Stars | Ratings | Share |
| --- | --- | --- |
| 5 | 54,879 | 18% |
| 4 | 103,401 | 35% |
| 3 | 85,273 | 29% |
| 2 | 33,356 | 11% |
| 1 | 12,777 | 4% |

**Upgraded from `hedged` on 2026-09-21, same day it was raised.** The plain
fetcher gets an empty shell from this page — the Stage 1 finding for Goodreads
generally — but that is JavaScript rendering, not an access wall: the page loads
normally in a browser with **no account and no login**. Worth knowing for every
other Goodreads page this site might need.

The owner's three figures matched the page exactly. The `c-038` caveat about
owner knowledge not extending to a website's metrics no longer bites, because the
site's own page is now the source rather than a report of it.

**These numbers decay.** They were rising on the day they were taken and will not
match by the time anyone reads the page. Rules for using them:

- Round, and date: "around 290,000 ratings, averaging about 3.5 (September 2026)".
- Never publish the exact integers. A precise figure claims a currency the site
  cannot maintain, and 289,686 will be wrong within a week.
- Re-check before any page that leans on them ships, and re-date this entry.

**Why it is worth keeping at all:** the interesting fact is not the volume, it is
the gap between them. A book with a quarter of a million ratings averaging ~3.5
is both a genuine phenomenon and genuinely divisive — that is a low average for a
bestseller with this profile, and roughly one reader in six wrote a review, which
is a high engagement ratio.

The distribution says it more precisely than the average does. A little over half
the ratings are 4 or 5 stars, but **15% sit at 1 or 2** — nearly one rating in
seven is actively negative, and the largest single band is 4 stars rather than 5.
That is the shape of a book people argue about, not one they mildly like, and it
is a stronger foundation for the page than "3.53" is. The site already argues the divisiveness from reviews
(`c-028`, `/analysis/is-anyone-meant-to-be-likeable`). This is the same claim in
aggregate form, and it supports the page rather than duplicating it.

**What it may not be used for:** anything about the text. Goodreads remains `low`
as a fact source about the books, and an average rating is not evidence about
quality, only about reception.
