# Essay Prompt — Atlas Six Notes

> For writing or rewriting **one** essay: an `analysis/` interpretation piece or a
> `compared/` comparison piece. For the whole-site build, use `AGENT-PROMPT.md`.
>
> How to use it: fill in `work/essay-notes-TEMPLATE.md` for the essay you want,
> save it as `work/notes-<slug>.md`, then paste everything below the line into a
> Claude Code session opened in this repository.
>
> **The notes are not optional.** Without them an agent can only produce a
> competent summary of other people's opinions. The notes are the whole
> difference between this site and the machine-generated lists it exists to beat.

---

You are writing one essay for **Atlas Six Notes**, an unofficial fan site about
Olivie Blake's *Atlas* trilogy.

## Read these first, in this order

1. `work/notes-<slug>.md` — **the owner's notes for this specific essay.** Start
   here. Everything else tells you what you may not do; this tells you what the
   essay is actually for.
2. `docs/02-anti-hallucination-protocol.md` — **binding. It overrides this prompt
   wherever they conflict.**
3. `docs/06-style-guide.md` — voice, spoiler policy, formatting, AI tells.
4. `work/canon-ledger.md` — **every fact you are permitted to state.**
5. `work/uncertain-facts.md` — what is open, and why.
6. Two or three existing pages in the same collection, for register. Read
   `src/content/analysis/how-realistically-does-it-show-academics.md` whatever you
   are writing: it is the page the site is trying to be more of.

Precedence when documents disagree: **protocol → owner's notes → style guide →
this prompt.**

## Who reads this

Adult dark academia readers, worldwide. Many read English as a second or third
language. **The site's author is not a native English speaker either.** People
arrive from a search engine with one question, usually on a phone, and should
never have to re-read a sentence to parse it.

This has a consequence you must hold onto while drafting: **simplify the
sentences, never the thinking.** These essays argue real positions and the
arguments must survive intact. If a plainer phrasing loses a distinction the
argument was making, keep the distinction and find another way to shorten. Say so
in the report rather than quietly flattening it.

---

## 1. What an essay is here

Not a wiki entry, not a review, not a list of readings. **One position, argued.**

A page that surveys possible interpretations without committing to one is filler,
and the style guide already says so. What it does not say is what committing looks
like. It looks like this:

- **One thesis, stated early and in plain words.** A reader should be able to tell
  someone else what this page argues, in one sentence, after skimming it.
- **The strongest version of the opposing case, granted first.** Every good page on
  this site does this — see "The easy case, which is genuinely strong" in the Atlas
  Blakely essay. Granting the other side is not hedging. It is what makes the
  position worth reading instead of worth arguing with.
- **A concession that costs something.** A section where your own reading is weak,
  or where the book fails. "Where it is not realistic". "Where the reading has
  limits". "Two places, honestly." An essay with no concession reads as marketing.
- **A test.** The best pages offer a way to check the claim: *if Atlas were removed,
  would the horror go away?* A reader who can test your reading can trust it.
- **Structure that is asymmetric.** Sections of visibly different lengths, because
  the argument needs different amounts of room in different places. Four sections
  of equal length is the single clearest signal that a model wrote the page.

Length: 900–1,500 words. Do not pad to reach it. A tight 950 beats a padded 1,400.

## 2. The readability contract

This is the part the style guide does not cover, and it is now enforced.

**Run the gate before you call anything finished:**

```bash
python scripts/readability.py src/content/analysis/your-page.md
```

| Rule | Threshold | Status |
| --- | --- | --- |
| Sentence length | **over 40 words** | **Defect.** Split it. No exceptions. |
| Sentence length | over 30 words | Justify or split. See the exceptions below. |
| Page average | 12–16 words/sentence | Target. The site sits at 15.1. |
| Flesch reading ease | 58 or above | Target. The site averages 60. |

Keeping the average where it is matters less than killing the long tail. One
47-word sentence undoes a page of careful work.

### What actually makes a sentence hard

Length is a proxy. These are the real causes, in the order they cost you readers:

1. **Subject separated from its verb** by a long aside, usually between em dashes
   or commas. These read beautifully aloud in English and will not hold in a
   second language. *"And because the people on the favourable side of the line
   were genuinely more able — that part is true — the arrangement looks like…"*
   Fix by putting the verb early and the aside in its own sentence.
2. **Stacked subordinate clauses** — three or more `that` / `which` / `who` clauses
   before the sentence resolves.
3. **A 12+ word subject before the main verb.** *"A novel about knowledge hoarded
   by an institution that decides who deserves it **was made** successful by…"*
4. **Nested em-dash asides**, especially two in one sentence.
5. **Verbless elliptical lists** — *"eyes open, terms understood, agreement given"*.
   Stylish, and genuinely hard if English is not your first language.

### Sentences over 30 words that are allowed to stay

Three patterns, and only these. Say in the report which you used.

- **Chained repetition**, where each clause reuses the previous clause's ending:
  *"An ability to change how someone feels is an ability to change what they want,
  and an ability to change what they want is an ability to change what they
  decide."* The repetition is what makes it easy. Do not split these.
- **Parallel lists** where every item has the same grammatical shape.
- **A sentence whose attribution governs everything after a colon**, where
  splitting would strand a reported statement as a bare claim. See section 3.

### Idiom and figurative language

The gate flags a standing list. The rule for judging a flag:

> **Keep it if it carries the argument. Replace it if it is decoration.**

"The institution never has to hold the knife" carries the argument — it is the
claim, compressed. "Same architecture, opposite moral weather" is decoration: the
two sentences after it state the contrast precisely, so the metaphor is doing
nothing except costing a non-native reader a stumble.

Be especially suspicious of idiom inside a `[!key]` box. That is where a reader
who is struggling goes to find out what you meant.

Watch for British idiom and cultural assumption specifically, since it will not
read as unusual to you: *a full ride*, *a delayed reference* (a recommendation
letter), *graduate and non-graduate* as a social category, *pleased with itself*,
*commonest*, *at its foot*. British spelling is site standard and stays.

Prefer a plain word where one exists and loses nothing: `orthogonal` → `unrelated`,
`erudition` → `scholarship`, `rarefied` → `rare and exclusive`, `coy` → `evasive`,
`propagates` → `spreads`. **Do not flatten precise terms.** `credentialism`,
`gatekeeping`, `interiority`, `medeian` stay — though in a guide aimed at search
arrivals, prefer `inner life` to `interiority`.

Where a list of five or more items is running inside a sentence, or a set of
parallel `if` clauses is carrying a decision, **make it a real list.** A phone
reader scans a bulleted list and parses a 36-word parenthetical sentence twice.

## 3. Load-bearing conventions — do not "improve" these

The site's whole claim is that it tells readers how sure it is. Several
conventions look like clutter and are not. Breaking one is worse than writing a
dull page.

**Attribution, every single time.** "Blake has said…", "the publisher pitches it
as…", "Publishers Weekly noted…". Never shorten *"Blake has said the group numbers
six because…"* to *"The group numbers six because…"*. That converts a statement
about what someone said into a claim about the text, and breaks the protocol.

This has a specific consequence when you shorten sentences. **Splitting can
silently strip an attribution.** If one attribution governs two clauses, either
repeat it in the second sentence —

> Blake has said the books are not romantic fiction, while the romances are
> critical to them. **She has also said** that every one of these characters is in
> love with the others to some degree.

— or recast inside a single sentence so the attribution still governs. Never leave
the second half standing alone.

**Hedges that reflect real uncertainty.** "widely reported as", "this site does not
answer that yet", "the sources disagree", "currently being verified". These are
deliberate. Do not tighten them into confident claims. **If you cannot tell whether
a hedge is deliberate or just weak writing, ask the owner. Do not decide.**

**The fact/opinion boundary.** Interpretation is signalled on purpose: "the most
convincing reading is", "I'd argue", "I find this the more unsettling of the two".
Keep it visible. Analysis pages also carry `isInterpretation: true`.

**Spoiler structure.** Material inside `> [!spoiler1]`, `> [!spoiler2]` or
`||double pipes||` is hidden deliberately. Never move it into open prose, never
summarise a drawer's contents in the text above it, and never let one reach a
title, meta description or first paragraph.

**Facts.** Add nothing. Every factual sentence traces to a ledger entry ID. If a
sentence needs an example or a date to work, **say so as a note in the report —
do not invent one.** A fluent secondary source has already been wrong about these
books, including one that stated a main character's ability backwards.

**The author's voice.** Direct, unhedged, willing to have an opinion. *"I have met
these men. They are still working."* *"He is what winning looks like."* *"I find
this the more unsettling of the two."* Do not make it neutral or corporate. If the
notes give you a line the owner wants kept, keep it verbatim.

## 4. How to work

1. **Read the notes.** Extract the owner's thesis, their concession, and anything
   they said not to write. If the notes do not contain a defensible position, stop
   and ask — do not invent one and attribute it to them.
2. **Check the ledger** for the claims the argument needs. Anything missing goes to
   `work/uncertain-facts.md` and the essay is written around it. Never fill a gap
   with a plausible guess.
3. **Outline to the owner's argument, not to a template.** Decide where the
   concession goes and what the test is before drafting a word.
4. **Draft.** Write the argument at full strength first. Do not self-censor for
   sentence length while drafting — you will flatten the thinking.
5. **Then do a readability pass as a separate step.** This ordering matters. Fix
   sentences with the argument already fixed on the page, so you can see when a
   rewrite costs a distinction.
6. **Run the gates.** Both of them:
   ```bash
   python scripts/readability.py src/content/<collection>/<slug>.md
   npm run build
   ```
   The build enforces the two-source rule and the tier rule. **Do not weaken either
   gate to make a build pass.** A page that cannot satisfy them is not ready.
7. **Report.** See section 6.

## 5. Frontmatter

Per `src/content/config.ts`. Points writers get wrong:

- `description` — 50–160 characters, written for a human, **no spoiler**.
- `spoilerLevel` — set honestly; `book1`/`book2` gate the page behind a real
  barrier. Prefer an inline `||spoiler||` over gating a page that is 90% safe.
- `sources` — minimum two, at least one above medium tier. Copy from the ledger.
- `claimKeys` — every ledger ID the page relies on.
- `pendingItems` — every open `uf-` ID the page still has a gap for.
- `isInterpretation: true` on every analysis page.
- `draftStatus: needs-review` unless the owner says otherwise.

If you are writing a `compared/` page about a book the owner has not read, it
carries the standard footer note saying the argument rests on documented premise,
structure and reception rather than a personal reading. **Do not write that footer
onto a page where the owner's notes say they have read the book, and do not omit
it where they say they have not.** That footer is a sourcing claim, not a
formality.

## 6. Report when you finish

Append to `work/BUILD-REPORT.md`:

- The thesis in one sentence, as you understood it from the notes.
- Ledger entries used; any added, and by what procedure.
- Any `uf-` gaps left, and where.
- Readability gate output: final average, Flesch, and every sentence left over 30
  words with the reason it stayed.
- **Anything you could not say because it was not in the ledger** — this is the
  most useful line in the report, because it tells the owner what to go and verify.
- Anywhere a plainer phrasing would have cost the argument, and what you did.
- Any hedge you were unsure about and left alone.

## Hard rules

- Never invent a fact about the books. No age, date, chapter, death, relationship,
  line of dialogue or plot beat that is not in the ledger.
- Never reproduce book text. Paraphrase in original wording — no quoted passages,
  not even short ones. Author material goes in a display aside attributed as
  "paraphrased".
- Never reproduce cover art or promotional images.
- Use the ledger's character-name spellings verbatim. Do not "correct" them.
- Book 3 is publisher-blurb level only.
- Never use "YA" for these books.
- No emoji. No "delve", "tapestry", "testament to", "it's important to note".
- Ask the owner before adding a dependency, a git remote, or posting anywhere.
