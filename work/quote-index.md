# Quote Index — the lines readers actually mark

What readers highlight is a demand signal the site can use. Every entry below is
a line from the *Atlas* trilogy that Goodreads readers have marked, recorded here
**by what it is about**, not by what it says. The index exists to answer three
questions while planning or drafting a page:

1. Which ideas in the book does the fandom keep returning to?
2. Where in the text can I point a reader, to support a claim?
3. What language do readers themselves use for a theme, for keyword work?

---

## The rule this file obeys

`docs/05-legal-and-placeholders.md` is binding: **zero book text on the site**,
not as an epigraph, not as a pull quote, not as one line to set the tone. So no
entry here carries the quoted wording. Each has a paraphrase in my own words plus
a Goodreads permalink — the exact line is one click away and never sits in this
repository.

The verbatim text lives in `work/quotes-verbatim.local.md`, which is gitignored
and stays on the owner's machine. **Do not commit it, and do not paste a line
from it into a page.** A page may describe a moment, argue about it, and point at
it; it may not reproduce it.

## Provenance, stated plainly

- **Supplied by the owner on 2026-09-21**, copied from a Goodreads quotes
  listing. I did not fetch or verify any of it against a source of my own.
- **Like counts are that day's snapshot.** They move. Treat them as rank order,
  not as measurements, and re-date them if they are ever refreshed.
- **Goodreads quote text is reader-transcribed and unreliable as to exact
  wording.** This list proves it five times over. Five lines are each submitted
  twice under different ids — `q-001`, `q-004`, `q-008`, `q-011`, `q-016` — and
  no pair matches. They differ by punctuation (`its` / `it's`), by an opening
  word, and twice by length, where one submission carries the surrounding
  sentences and the other does not. **The duplicates also split the like count**,
  so popularity here is a floor, not a total. If a page ever needs the precise
  phrasing of a line, check the book, not this file.
- **Two entries carry a Goodreads book id that is not Book 1's.** `q-028` and
  `q-029` are labelled *The Atlas Six (The Atlas, #1)* but link to
  `book/show/59443350` and `book/show/59108922` rather than `50520939`. Those may
  be other editions or other books in the series; the Goodreads book pages return
  an empty shell to a fetcher, so this is unresolved. **Do not state which book
  those two lines come from.**
- **Speakers are recorded only where the line itself names one.** Readers
  attribute many of these to specific characters. That attribution is not
  evidence and is not recorded here; anything else would breach
  `docs/02-anti-hallucination-protocol.md`.

## Conventions

- IDs are sequential and never reused.
- **Gist** — one line, my words, what the quote is *about*.
- **Characters** — only those named or directly addressed inside the line itself.
  `—` means the line names nobody.
- **Themes** — from the controlled vocabulary below. Extend the vocabulary rather
  than inventing a one-off label.
- **Keywords** — free semantic terms, for clustering and for
  `work/keyword-research.md`. Mostly the words a reader would reach for rather
  than the book's own.

  **Where those are the same thing, the book's phrase is kept** — `binary stars`,
  `fire hazard`, `starve correctly` and `made herself queen` are all here,
  because a reader looking for one of these lines types the line. A keyword is a
  retrieval string, not a quotation. The limit: a few words, never a sentence,
  and **never rendered on the site** — not in prose, not in a heading, not in a
  meta description, and least of all inside quotation marks, which would turn a
  search term into the reproduction `docs/05` forbids.
- **Hooks** — pages this line could support. A hook is a suggestion, not a
  commitment, and never a licence to quote.
- Entries are ordered by like count, highest first.

### Theme vocabulary

`knowledge-cost` · `knowledge-hunger` · `ambition` · `fate-and-destiny` ·
`power` · `gender-and-power` · `manipulation` · `individuality-vs-belonging` ·
`codependence` · `fire-imagery` · `self-destruction` · `scarcity-and-appetite` ·
`mortality-and-fragility` · `myth-retelling` · `recognition-and-being-known` ·
`fear-vs-envy` · `order-vs-chaos` · `perception-and-reality` ·
`history-and-narrative` · `money-and-class` · `attention-and-obscurity` ·
`villainy` · `group-identity` · `guilt-and-apology` · `restraint-and-choice` ·
`protection-and-loyalty`

---

## Entries — *The Atlas Six* (Book 1)

All labelled Book 1 on Goodreads. `q-028` and `q-029` carry a different book id
and are the two exceptions noted above — treat their book as unknown.

### q-001 — knowledge as an appetite that grows by feeding

**Gist:** learning more widens the sense of how much is unknown rather than closing it.
**Characters:** —
**Themes:** knowledge-hunger, knowledge-cost
**Keywords:** craving, never enough, the more you learn the less you know, intellectual hunger, impostor feeling
**Likes:** 466 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10738402
**Note:** duplicated on Goodreads as https://www.goodreads.com/quotes/10738401 (55 likes), with different punctuation. Same line, two ids.
**Hooks:** `analysis/what-dark-academia-actually-means`, `analysis/how-realistically-does-it-show-academics`

### q-002 — two people who only hold shape against each other

**Gist:** a pairing described as mutually stabilising and mutually diminishing — neither works alone.
**Characters:** —
**Themes:** codependence, recognition-and-being-known
**Keywords:** binary stars, orbit, gravitational pull, rivals who need each other, two halves
**Likes:** 314 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10738406
**Note:** readers widely attribute this to one specific pair. The line names nobody; do not state the attribution as fact.
**Hooks:** `characters/nico-de-varona`, `characters/libby-rhodes`, `analysis/the-elimination-mechanic`

### q-003 — the unarmed man, and being his weapon

**Gist:** a warning that the person who threatens you openly is less dangerous than the one using you against someone else.
**Characters:** —
**Themes:** manipulation, power
**Keywords:** used as a tool, who is the real target, disarming, being weaponised, quiet threat
**Likes:** 311 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10738426
**Hooks:** `analysis/is-atlas-blakely-the-villain`, `characters/callum-nova`

### q-004 — a woman who has stopped underestimating herself

**Gist:** self-knowledge treated as the source of a woman's danger, rather than her beauty or her power.
**Characters:** —
**Themes:** gender-and-power, power
**Keywords:** knowing your worth, dangerous woman, self-possession, feminine power
**Likes:** 277 (2026-09-21), plus 35 on the duplicate
**Locator:** https://www.goodreads.com/quotes/10868941
**Note:** submitted again as https://www.goodreads.com/quotes/10979153 (35 likes), without the opening word. Same line, two ids.
**Hooks:** `characters/parisa-kamali`, `analysis/is-anyone-meant-to-be-likeable`

### q-005 — wanting to be singular and wanting to belong

**Gist:** names the contradiction between the drive to be unlike anyone and the drive to be one of a group.
**Characters:** Parisa (named as the speaker inside the line)
**Themes:** individuality-vs-belonging
**Keywords:** need to be special, need to fit in, conformity, exceptionalism, contradiction of being human
**Likes:** 213 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10832580
**Hooks:** `characters/parisa-kamali`, `analysis/what-dark-academia-actually-means`

### q-006 — devotion phrased as a fact about the world

**Gist:** one character tells another that her being incandescent is as fixed as the ground underfoot.
**Characters:** —
**Themes:** fire-imagery, recognition-and-being-known
**Keywords:** romantic declaration, burning, steadfast, seeing someone fully
**Likes:** 186 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10920821
**Hooks:** `characters/libby-rhodes`, `characters/nico-de-varona`

### q-007 — knowledge has a body count

**Gist:** states flatly that nothing is learned without something being destroyed to get it.
**Characters:** —
**Themes:** knowledge-cost
**Keywords:** price of knowledge, sacrifice, what learning costs, ruthless academia
**Likes:** 182 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10805220
**Hooks:** `analysis/the-elimination-mechanic`, `analysis/is-atlas-blakely-the-villain`, `analysis/what-dark-academia-actually-means`

### q-008 — godlike, and bad at it

**Gist:** the group's power described as total authorship over their own worlds, exercised destructively.
**Characters:** Callum (named as the speaker in the longer submission)
**Themes:** power, self-destruction
**Keywords:** playing god, hubris, destructive power, godhood, curses and blessings
**Likes:** 163 (2026-09-21), plus 25 on the duplicate
**Locator:** https://www.goodreads.com/quotes/10738417
**Note:** submitted again as https://www.goodreads.com/quotes/10805221 (25 likes), with the preceding sentences included. That longer version is what supplies the speaker; the short one names nobody.
**Hooks:** `analysis/medeians-and-magicians`, `analysis/is-anyone-meant-to-be-likeable`

### q-009 — not knowing how to exist when she is absent

**Gist:** a dependence framed as a curse — the other person is the condition for noticing anything at all.
**Characters:** Nico (named in the line)
**Themes:** codependence, recognition-and-being-known
**Keywords:** cannot function without her, curse, attention, mutual reliance
**Likes:** 162 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10832569
**Hooks:** `characters/nico-de-varona`, `characters/libby-rhodes`

### q-010 — knowing the shape someone takes up

**Gist:** a claim of recognition so exact it is offered as proof of the speaker's standing to go looking for her.
**Characters:** —
**Themes:** recognition-and-being-known, codependence
**Keywords:** knowing someone completely, searching for her, proof of love, being seen
**Likes:** 122 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10990579
**Hooks:** `characters/nico-de-varona`, `characters/libby-rhodes`

### q-011 — self-destruction as a bid for ordinariness

**Gist:** emptiness treated as the shared condition, and self-immolation as the proof of being like everyone else.
**Characters:** —
**Themes:** self-destruction, fire-imagery, individuality-vs-belonging
**Keywords:** emptiness, burning yourself out, proving you are normal, hollow, riddled with vacancies
**Likes:** 119 (2026-09-21), plus 44 on the duplicate
**Locator:** https://www.goodreads.com/quotes/10738410
**Note:** submitted again as https://www.goodreads.com/quotes/10942795 (44 likes), opening two sentences earlier — the longer version is the one that ties the emptiness to the group's power rather than to people in general.
**Hooks:** `analysis/what-dark-academia-actually-means`, `analysis/is-anyone-meant-to-be-likeable`

### q-012 — Persephone, by either account, ends up queen

**Gist:** the myth read as indifferent to whether she was taken or ran — the outcome is sovereignty either way.
**Characters:** —
**Themes:** myth-retelling, gender-and-power
**Keywords:** Persephone, Demeter, abduction or escape, made herself queen, Greek myth
**Likes:** 102 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10931441
**Hooks:** `characters/parisa-kamali`, `compared/ninth-house`, `analysis/what-dark-academia-actually-means`

### q-013 — learning to starve correctly

**Gist:** everyone is described as deprived; survival belongs to those who ration rather than gorge, since excess is itself the poison.
**Characters:** —
**Themes:** scarcity-and-appetite, ambition, self-destruction
**Keywords:** hunger, excess, too much too fast, discipline, appetite as poison
**Likes:** 87 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10738414
**Hooks:** `analysis/the-elimination-mechanic`, `analysis/how-realistically-does-it-show-academics`

### q-014 — breaking in unheroic ways

**Gist:** observes how many ways a person can come apart, and how few of them look like anything noble.
**Characters:** —
**Themes:** mortality-and-fragility
**Keywords:** fragility, human weakness, unheroic, coming apart, vulnerability
**Likes:** 85 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10738420
**Hooks:** `analysis/is-anyone-meant-to-be-likeable`, `characters/tristan-caine`

### q-015 — stop apologising for the damage

**Gist:** one character tells another to quit managing the harm her power does and let it happen.
**Characters:** Rhodes (addressed by name in the line)
**Themes:** fire-imagery, power, gender-and-power
**Keywords:** stop apologising, let it burn, permission to be powerful, fire hazard
**Likes:** 74 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/11049491
**Hooks:** `characters/libby-rhodes`, `characters/nico-de-varona`

### q-016 — remembering being set on fire, fondly

**Gist:** a first meeting recalled as an act of unhesitating violence, and wished for more often.
**Characters:** —
**Themes:** fire-imagery, codependence
**Keywords:** first meeting, setting him on fire, antagonistic attraction, rivalry
**Likes:** 68 (2026-09-21), plus 22 on the duplicate
**Locator:** https://www.goodreads.com/quotes/10832570
**Note:** submitted again as https://www.goodreads.com/quotes/10834776 (22 likes), identical but for a paragraph break. Same line, two ids.
**Hooks:** `characters/nico-de-varona`, `characters/libby-rhodes`

### q-017 — ambition as a shameful necessity

**Gist:** ambition named as a tainted word the character is nonetheless bound to, with destiny used to justify the wanting.
**Characters:** —
**Themes:** ambition, fate-and-destiny
**Keywords:** ambition is a dirty word, meant for greatness, destiny, ego, female ambition
**Likes:** 63 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10897117
**Hooks:** `analysis/is-anyone-meant-to-be-likeable`, `analysis/the-elimination-mechanic`

### q-018 — fear me rather than envy me

**Gist:** an instruction to reclassify the speaker from object of envy to object of fear.
**Characters:** Reina (addressed by name in the line)
**Themes:** fear-vs-envy, power, gender-and-power
**Keywords:** envy, fear, warning, power between women
**Likes:** 60 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10832574
**Hooks:** `characters/reina-mori`, `characters/parisa-kamali`

### q-019 — being looked at and still not seen

**Gist:** one character tells another that recognising a type is not the same as knowing a person, and that nothing will be visible until she chooses to show it.
**Characters:** Parisa and Reina (both named in the line)
**Themes:** recognition-and-being-known, gender-and-power
**Keywords:** underestimated, reduced to her looks, women like her, you think you know me, control over what is seen
**Likes:** 55 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10805214
**Hooks:** `characters/parisa-kamali`, `characters/reina-mori`, `analysis/is-anyone-meant-to-be-likeable`

### q-020 — magic defined against entropy

**Gist:** the world is taken to be chaos by default, which makes magic a form of order because it is control.
**Characters:** —
**Themes:** order-vs-chaos, power
**Keywords:** entropy, chaos, magic as control, physics of magic, magic system
**Likes:** 52 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10738399
**Hooks:** `analysis/medeians-and-magicians`, `analysis/how-realistically-does-it-show-academics`

### q-021 — not owing an apology for taking up space

**Gist:** one character tells another to stop treating their own existence as something requiring apology.
**Characters:** —
**Themes:** guilt-and-apology, recognition-and-being-known
**Keywords:** sorry for existing, self-worth, taking up space, reassurance
**Likes:** 50 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10832572
**Hooks:** `analysis/is-anyone-meant-to-be-likeable`
**See also:** `q-015`, which is the same instruction aimed at power rather than at existing.

### q-022 — a toast to decay

**Gist:** asked what the occasion is, a character answers with mortality and the certainty of ending up as dust.
**Characters:** Tristan (named as the speaker)
**Themes:** mortality-and-fragility, order-vs-chaos
**Keywords:** fragile mortality, chaos and dust, gallows humour, toast, nihilism
**Likes:** 47 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10832575
**Hooks:** `characters/tristan-caine`, `analysis/is-anyone-meant-to-be-likeable`

### q-023 — a promise of protection, made once

**Gist:** a short vow to have someone's back from that moment on.
**Characters:** Rhodes (addressed by name)
**Themes:** protection-and-loyalty, codependence
**Keywords:** I've got you, promise, loyalty, turning point, devotion
**Likes:** 46 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10832577
**Hooks:** `characters/libby-rhodes`, `characters/nico-de-varona`

### q-024 — ruin worn as ornament

**Gist:** a woman's capacity for destruction described as something she wears like wealth.
**Characters:** —
**Themes:** gender-and-power, power
**Keywords:** devastation, jewels, glamour of ruin, dangerous beauty
**Likes:** 39 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10832581
**Hooks:** `analysis/what-dark-academia-actually-means`, `analysis/is-anyone-meant-to-be-likeable`

### q-025 — capacity is not the same as use

**Gist:** separates what a person is able to do from what they decide to do with it.
**Characters:** —
**Themes:** restraint-and-choice, power
**Keywords:** power versus choice, restraint, moral responsibility, what you do with it
**Likes:** 38 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10942773
**Hooks:** `analysis/is-atlas-blakely-the-villain`, `analysis/medeians-and-magicians`

### q-026 — the crowd at the Mona Lisa

**Gist:** notes that people queue for the one famous painting and cannot name what hangs beside it, and declines to treat that as a failing.
**Characters:** —
**Themes:** attention-and-obscurity, individuality-vs-belonging
**Keywords:** Mona Lisa, fame, overlooked, why one becomes famous, attention economy
**Likes:** 36 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10684505
**Hooks:** `analysis/the-elimination-mechanic`, `analysis/what-dark-academia-actually-means`

### q-027 — history's shape is drawn by its winners

**Gist:** progress is assumed to be a steady climb, but the account comes from whoever won, so the shape may be wrong.
**Characters:** —
**Themes:** history-and-narrative, power
**Keywords:** history written by the victors, progress, unreliable record, who tells the story
**Likes:** 36 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10865303
**Hooks:** `analysis/is-atlas-blakely-the-villain`, `analysis/medeians-and-magicians`, `analysis/what-dark-academia-actually-means`

### q-028 — money buys the rest of it

**Gist:** since happiness is not purchasable by anything, money is credited with buying everything else.
**Characters:** —
**Themes:** money-and-class, power
**Keywords:** money can't buy happiness, wealth, cynicism about money, privilege
**Likes:** 29 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/11132942
**Note:** listed under `book/show/59443350`, not Book 1's id. Book unknown — see the provenance section.
**Hooks:** `compared/the-secret-history`, `analysis/what-dark-academia-actually-means`

### q-029 — perception stands in for the real

**Gist:** denies that anything is seen as it is; what is seen is how it is taken.
**Characters:** —
**Themes:** perception-and-reality, manipulation
**Keywords:** perception is reality, illusion, nothing is real, how we see things
**Likes:** 28 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/11013197
**Note:** listed under `book/show/59108922`, not Book 1's id. **Probably Book 1 all the same:** a Goodreads review of Book 1 dated November 2021 quotes this line among five others it takes from the novel, four of which are indexed here (`gr-r-001` in `work/reviews.json`). A reader review is `low` tier, so this narrows the question rather than closing it — but a Book 1 reviewer quoting it in 2021 is hard to explain otherwise.
**Hooks:** `analysis/medeians-and-magicians`, `characters/callum-nova`

### q-030 — what is distasteful about villains

**Gist:** locates the offence of villainy not in the cruelty of the methods but in the nakedness of the wanting.
**Characters:** —
**Themes:** villainy, ambition
**Keywords:** what makes a villain, desire, wanting too much, morally corrupt, appetite
**Likes:** 26 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10964863
**Hooks:** `analysis/is-atlas-blakely-the-villain`, `analysis/is-anyone-meant-to-be-likeable`, `characters/callum-nova`

### q-031 — the Society as a male invention

**Gist:** a character jokes that an institution requiring a death to join could only have been designed by men.
**Characters:** Libby (named as the speaker)
**Themes:** gender-and-power, villainy
**Keywords:** men are cancelled, founded by men, initiation, joke, funny lines
**Likes:** 25 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/11071885
**Hooks:** `characters/libby-rhodes`, `analysis/the-elimination-mechanic`, `guides/new-reader-guide`
**Note for drafting:** useful evidence that the book's register is funnier than "dark academia" leads readers to expect — relevant to the expectation-setting the new-reader guide does.

### q-032 — the players over the game

**Gist:** states a preference for the people competing over the competition itself.
**Characters:** —
**Themes:** manipulation, group-identity
**Keywords:** the game, players, spectator, watching people, who is really playing
**Likes:** 23 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10942755
**Hooks:** `analysis/the-elimination-mechanic`, `analysis/is-atlas-blakely-the-villain`

### q-033 — six, then one

**Gist:** marks the point where a group of six stops being six, described as irreversible.
**Characters:** —
**Themes:** group-identity, individuality-vs-belonging
**Keywords:** six became one, irreversible, the group, no going back
**Likes:** 22 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10832587
**Hooks:** `analysis/the-elimination-mechanic`
**Spoiler note:** whatever this refers to, it reads as a structural turning point. Treat as `book1` spoiler level at minimum, and do not paraphrase it into a page without checking what it actually describes.

### q-034 — the thought that cannot be taken back

**Gist:** nothing is held to be more destructive than a thought, particularly one that cannot be withdrawn.
**Characters:** —
**Themes:** knowledge-cost, manipulation
**Keywords:** destructive thought, cannot be unthought, irrevocable, regret, what you can't unsay
**Likes:** 22 (2026-09-21)
**Locator:** https://www.goodreads.com/quotes/10942794
**Hooks:** `analysis/medeians-and-magicians`, `analysis/is-anyone-meant-to-be-likeable`

---

## Not from this series — logged, not indexed

### x-001 — *Cloud Atlas*, David Mitchell

A quote about clones being individually distinct despite identical origin
(https://www.goodreads.com/quotes/408696, 77 likes) arrived inside this batch. It
is from **David Mitchell's *Cloud Atlas***, not from Olivie Blake. It is not part
of the index and must never be attributed to the trilogy.

**Why the record is worth keeping:** it is direct evidence of the title collision
`work/keyword-research.md` cares about. A reader browsing quotes with "atlas" in
view is served *Cloud Atlas* alongside *The Atlas Six* — the same disambiguation
problem the naming decision in `docs/05` already accounts for. Worth a line in
the keyword file if that document is ever revised.

---

## Open work

- **Books 2 and 3 are not represented.** Every entry is from *The Atlas Six*. A
  pass over *The Atlas Paradox* and *The Atlas Complex* would show whether the
  themes readers mark shift across the trilogy — a genuine essay in itself.
- **Like counts need re-dating if reused.** Anything built on the rank order
  above should say when it was captured.
- **No entry is tied to a chapter or a scene.** Locations would make the index far
  more useful while drafting, and they require the books, not this file.
- **Theme counts, once there is more data.** With Books 2 and 3 added, the
  vocabulary above becomes countable: which themes readers mark most is a
  content-planning signal in its own right. Even at 34 entries the shape is
  visible — `fire-imagery`, `codependence` and `recognition-and-being-known`
  cluster on one pair of characters, and `knowledge-cost` carries the top of the
  list.
- **Two book ids unresolved** (`q-028`, `q-029`). A browser visit to those two
  Goodreads pages would settle which book they belong to; the fetcher gets an
  empty shell.
- **Duplicate submissions split the like counts.** Where a line exists under two
  ids, the combined figure is noted, but Goodreads does not merge them, so any
  ranking taken from this file understates the doubled lines.
