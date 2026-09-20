# Uncertain Facts — Owner Review Queue

Claims the agent wanted but could not support to the standard in
`docs/02-anti-hallucination-protocol.md`.

**For the owner:** you have Books 1 and 2. Work down the list, fill in Verdict
and Correction, and hand the file back. Anything you can't check, mark `skip` and
the claim stays off the site.

**Stage 1 run:** 2026-09-20. 18 items raised.
**Owner pass 1:** 2026-09-20 — 4 resolved (`uf-001`, `uf-002`, `uf-006`,
`uf-014`). 14 open, **none blocking**. Tier 1 is clear to build, minus
`/news/adaptation`, which was cut.

---

## How to fill this in

| Verdict | Means |
| --- | --- |
| `confirmed` | Matches the books. Promote to the ledger and publish |
| `wrong` | Not what the text says. Put the right version in Correction |
| `partly` | Close but off. Explain in Correction |
| `skip` | Can't check, or not worth it. Claim stays off the site |

---

## Entry template

```
### uf-000 — [short label]
**Claim as drafted:** …
**Would appear on:** …
**Why it's here:** …
**What the agent found:** …
**How to check:** …
**Verdict:**
**Correction:**
```

---

## Blocking

These stop a Tier 1 page from shipping.

### uf-001 — Tristan Caine's ability

**Claim as drafted:** Tristan Caine's ability is to see through illusions — to
perceive what is actually there rather than what he is being shown.

**Would appear on:** `/characters/tristan-caine`, `/characters`, and in passing on
`/analysis/the-elimination-mechanic`

**Why it's here:** sources directly contradict each other, and the two readings
are close to opposites.

**What the agent found:**
- `high` Publishers Weekly — sees through illusions
- `medium` Recaptains — can see through illusions
- `medium-high` SuperSummary — calls him **an illusionist**

**How to check:** Book 1, wherever his specialty is first established.

**Verdict:** `confirmed` — owner, 2026-09-20

**Correction:** None. The ability is seeing through illusions: perceiving what is
actually there rather than what he is being shown. **SuperSummary is wrong.**
Promoted to `c-011` at `definitive`. Treat SuperSummary as unreliable on character
detail from here on.

---

### uf-006 — Where *Sacred Hospitality* goes in the reading order

**Claim as drafted:** *Sacred Hospitality* is numbered 0.5 and can be read before
*The Atlas Six*.

**Would appear on:** `/guides/reading-order` — the page cannot ship without an
answer

**Why it's here:** the numbering and the publication history point different ways,
and a reading-order page that gets this wrong spoils people.

**What the agent found:**
- `high` Wikipedia — *Sacred Hospitality* (The Atlas #0.5), 2022, described as set
  before the events of the novel
- `high` Pan Macmillan Australia — publisher listing, 2022
- Search results indicate it was published between Books 1 and 2 and marketed
  ahead of Book 2, and is bundled into some editions of *The Atlas Six*

**How to check:** you may already own it — it's included in some *Atlas Six*
editions.

**Verdict:** `confirmed` — owner, 2026-09-20

**Correction:** None. It is a **prequel to the trilogy**, so the 0.5 numbering
reflects story chronology and it can be listed as an optional starting point.
Promoted to `c-017`. The reading-order page should also note that it ships inside
some *Atlas Six* editions, and that readers who followed the series as it released
met it between Books 1 and 2.

---

### uf-014 — Current status of the Amazon adaptation

**Claim as drafted:** Amazon Studios is developing a television series with
Brightstar, with Blake as executive producer.

**Would appear on:** `/news/adaptation` — the entire page

**Why it's here:** **every source for this is from 2021–2022. It is now September
2026.** Four years is long enough for a development deal to have been made,
abandoned, or quietly expired, and an adaptation page confidently describing a
2021 announcement in the present tense is the fastest way to look like a dead
fan site.

**What the agent found:**
- `high` Wikipedia (both pages) — Amazon Studios acquired rights, reported
  December 2021; Brightstar; Blake executive producing
- `high` In Between Drafts interview (2022) — series in early creative development

**How to check:** not a books question.

**Verdict:** `skip` — owner, 2026-09-20. **Page dropped from Tier 1; no longer
blocking.** Revisit if a citable source turns up.

**Correction:** The owner reports **Amazon dropped the deal**. This is almost
certainly right and settles that the page must not use the present tense. But it
could not be sourced on 2026-09-20: searches returned only the original December
2021 announcements (Deadline, Reactor, Collider), and Blake's own series page
makes no mention of an adaptation — suggestive, but not a citation.

So the site currently cannot say either thing. Not "in development" (probably
false). Not "cancelled" (probably true, uncitable). Under the protocol, owner
knowledge is `definitive` for **book** facts; this is industry news, where the
owner is not the primary source.

**To unblock, any one of:**
1. A link to wherever you saw it — trade press, the author's newsletter or socials,
   a con panel. One citable source and the page ships.
2. Ship `/news/adaptation` as strictly dated history: what was announced in
   December 2021, flagged as the last confirmed development, with a visible
   last-verified date and no claim about the present. Honest, still ranks, and is
   easy to update later. **Recommended if there's no link to hand.**
3. Drop the page from Tier 1 and revisit.

---

## Improves a shipping page

### uf-002 — Whether Tristan can "see time"

**Claim as drafted:** Tristan can also perceive time.
**Would appear on:** `/characters/tristan-caine`
**Why it's here:** single medium source, uncorroborated anywhere else.
**What the agent found:** `medium` Recaptains only.
**How to check:** Books 1–2.
**Verdict:** `confirmed` — owner, 2026-09-20, **but embargoed**
**Correction:** There is something to this, but it is a **later-book reveal and a
major spoiler**. It is not part of Tristan's ability description and does not
appear on any Tier 1 page. If ever used it needs `spoilerLevel: book2` or higher
plus spoiler-gated presentation. Recorded under `c-011` as embargoed.

Sourcing note: Recaptains leaked this inside a page billed as a *Book 1* recap.
Its spoiler discipline is not trustworthy — check scope before citing it again.

---

### uf-003 — Which form of Nico's name to use

**Claim as drafted:** Page titled "Nico de Varona".
**Would appear on:** `/characters/nico-de-varona`, site-wide
**Why it's here:** style decision, not a fact dispute — but worth your call since
it's site-wide and awkward to change later.
**What the agent found:** Macmillan uses both "Nicolás Ferrer de Varona" and
"Nico de Varona"; PW uses the full form; everything else uses the short form.
**How to check:** your preference. Suggest full name once in the opening line,
short form everywhere else — matches how the books and the fandom refer to him and
captures both for search.

**Added 2026-09-20 (keyword research, evidence only — does not resolve this):**
the Fandom wiki carries `Nico Varona` as a 28-byte redirect stub and
`Nico de Varona` as the full 11,665-byte article, and `nico de varona` returns a
complete ten-suggestion autocomplete cluster. The fandom has canonicalised on
**Nico de Varona**, which is also the better search target. The ledger and your
preference still decide; this is just a thumb on the scale.

**Verdict:**
**Correction:**

---

### uf-004 — Reina Mori's full name and specialty detail

**Claim as drafted:** Reina Mori, a naturalist.
**Would appear on:** `/characters/reina-mori`
**Why it's here:** among the six, her full-name spelling rests on a single High
source, and "naturalist" is thinner in the sources than the other five specialties.
Recaptains adds an odd detail about being offered fruit by the earth that no other
source explains.
**What the agent found:** `high` PW — Reina Mori, naturalist. Others give first
name only.
**How to check:** Book 1. Confirm spelling and what a naturalist actually does.
**Verdict:**
**Correction:**

---

### uf-005 — Initiation before or after the elimination

**Claim as drafted:** The six are inducted, spend a year, then five are initiated
and one dies.
**Would appear on:** `/analysis/the-elimination-mechanic`, `/guides/new-reader-guide`
**Why it's here:** High sources word this differently. PW describes six as
initiated and then eliminating one; Locus describes only five as ever initiated.
**What the agent found:** `high` PW vs `high` Locus, as above. `medium-high`
SuperSummary sides with Locus.
**How to check:** Book 1. This is a sequencing detail — is the candidate year
before or after initiation? Matters because the elimination essay turns on what
they are agreeing to and when.
**Verdict:**
**Correction:**

---

### uf-012 — NYT debut position

**Claim as drafted:** Debuted at number three on the *New York Times* list.
**Would appear on:** `/about`, `/guides/new-reader-guide`
**Why it's here:** a specific number on a single source. "A *New York Times*
bestseller" is already publishable (`c-018`) and carries the same weight.
**What the agent found:** `high` Wikipedia — number three. Macmillan says "instant
NYT bestseller" without a rank.
**How to check:** not a books question. Easiest resolution is to just not state
the rank.
**Verdict:**
**Correction:**

---

### uf-013 — Award and best-of listings

**Claim as drafted:** Amazon Best Books of the Year; Vulture Best Fantasy Novel of
2022; Goodreads Choice Award nominee.
**Would appear on:** `/about`, `/guides/new-reader-guide`
**Why it's here:** all three come from publisher marketing copy alone. Publisher
copy is High tier for what a publisher claims, but awards are exactly where
marketing copy gets loose, and a "nominee" claim is easy to overstate.
**What the agent found:** `high` Macmillan only.
**How to check:** not a books question. Either verify each independently or
attribute them to the publisher rather than stating them flat.
**Verdict:**
**Correction:**

---

### uf-018 — Content warnings

**Claim as drafted:** The books depict domestic abuse, sexual assault and suicide.
**Would appear on:** `/guides/new-reader-guide`
**Why it's here:** single medium-high source. But this is the one category where
under-reporting is worse than over-reporting, and a newcomer guide that omits it
is doing its one job badly.
**What the agent found:** `medium-high` SuperSummary content warning.
**How to check:** Books 1–2 — you'll know. Worth getting precise rather than
dropping.
**Verdict:**
**Correction:**

---

### uf-016 — The Library's faked destruction

**Claim as drafted:** The Library of Alexandria faked its own destruction to
escape human greed.
**Would appear on:** `/analysis/the-elimination-mechanic`, `/guides/new-reader-guide`
**Why it's here:** single medium-high source; a distinctive worldbuilding hook that
no High source mentions.
**What the agent found:** `medium-high` SuperSummary only.
**How to check:** Book 1 Society history material.
**Verdict:**
**Correction:**

---

### uf-017 — The Fandom wiki typo

**Claim as drafted:** (Internal note, not a site claim.)
**Why it's here:** the planning doc cites "Tristan Cane" on the Fandom wiki as
evidence of its unreliability. On the character category page today the spelling
is correct — either it was fixed, or it sits on a page not checked.
**How to check:** no action needed. Noted so the claim isn't repeated as current
if the site ever discusses its own sourcing on `/sources`.
**Verdict:**
**Correction:**

---

## Tier 2 groundwork

Not needed for the launch set. Resolve when the plot pages come up.

### uf-007 — Ezra Fowler's role
**Claim as drafted:** held entirely; only the name is publishable.
**Why it's here:** major Book 1 spoiler; two medium sources give materially
different accounts. SuperSummary: posed as Libby's boyfriend, Atlas's accomplice,
jumps through time, abducts her. Recaptains: former initiate who faked his death,
worked with Atlas for years, takes Libby "to keep her safe". The *motive* differs
completely between them.
**How to check:** Book 1 ending, and Book 2 for what it recontextualises.
**Verdict:**
**Correction:**

---

### uf-008 — How Book 1 ends
**Claim as drafted:** held entirely.
**Why it's here:** the ending sequence rests on medium sources. Recaptains gives a
detailed account (the group settles on Callum; Tristan moves to act; a scream
interrupts; a body that proves to be illusion; Libby gone). SuperSummary gives a
compatible but differently-weighted version. Neither is corroborated by a High
source, because reviews don't spoil endings.
**How to check:** Book 1 final chapters. This is the core of `/plot/the-atlas-six`
and none of it ships without you.
**Verdict:**
**Correction:**

---

### uf-009 — Pan Macmillan page count for *The Atlas Complex*
**Claim as drafted:** none — flagged as bad data.
**Why it's here:** the publisher page returned **1237 pages**, which is implausible
for this novel and is almost certainly a mis-parse or a bundled-edition figure.
Recorded so nobody later "finds" it and uses it.
**How to check:** ignore. Don't publish page counts.
**Verdict:** `skip` (pre-filled — no action needed unless you disagree)
**Correction:**

---

### uf-010 — Edition dates and page counts generally
**Claim as drafted:** none.
**Why it's here:** the editions genuinely differ and the sources genuinely
disagree — self-published January 2020 at 383pp (Locus); Tor republished 2021
(Wikipedia); revised Tor edition March 2022 at 536pp (Locus); Macmillan lists
06 September 2022 at 416pp for ISBN 9781250854544. All of these can be true
across hardcover, paperback and revised printings.
**How to check:** no action. Site should say "first self-published in 2020,
revised and expanded for Tor in 2022" and avoid single definitive dates or page
counts.
**Verdict:** `skip` (pre-filled)
**Correction:**

---

### uf-011 — Katherine Rhodes
**Claim as drafted:** held entirely.
**Why it's here:** the name appears on the Macmillan page and as a separate
character article on the Fandom wiki. The shared surname with Libby Rhodes invites
an obvious inference about their relationship — which is exactly the kind of
inference the protocol bans.
**How to check:** Books 1–2.
**Verdict:**
**Correction:**

---

### uf-015 — The Forum
**Claim as drafted:** held.
**Why it's here:** an opposing group that wants knowledge made freely available.
Single medium-high source, and it sounds like it matters thematically — a
knowledge-hoarding secret society with an open-access rival is a gift for the
analysis pages if it's accurate.
**What the agent found:** `medium-high` SuperSummary only.
**How to check:** Books 1–2.
**Verdict:**
**Correction:**
