# Keyword Research — Tier 1

Researched 2026-09-20. Scope: the Tier 1 page list in `docs/03-content-plan.md`.

---

## 1. Method and limitations

**Read this before using any recommendation below.**

### What I could measure

| Method | Status | Volume |
| --- | --- | --- |
| Google autocomplete (`suggestqueries.google.com/complete/search?client=firefox`) | Worked | 173 distinct seed queries run |
| Fandom wiki structure via its MediaWiki API (`api.php`) | Worked | Full page list + byte sizes |
| Result-set composition via the WebSearch tool | Worked | 6 queries; returns titles + URLs, not rankings |
| Direct page fetches (WebFetch / curl) | Partial | Fandom blocks WebFetch with HTTP 402; the API does not |

### What I could NOT measure

- **No search volume. None.** No Keyword Planner, no Ahrefs, no Semrush, no Moz.
- **No keyword difficulty, no CPC, no traffic estimates.** There is not a single such
  number anywhere in this document, and none should be added later without a named tool.
- **No Google SERP.** Browser navigation to `google.com`, `html.duckduckgo.com` and
  `the-atlas-six.fandom.com` was denied by the environment's browsing policy. Bing over
  curl returned a JavaScript shell with no parseable results.
- **Therefore: no "People also ask" boxes and no "Related searches" strips were
  observed.** The brief listed these as evidence sources; I could not retrieve them.
  Every question in section 4 comes from autocomplete instead, which is a weaker but
  still real signal — it reflects queries Google has actually seen.
- **No ranking positions.** WebSearch returns a set of results for a query, not an
  ordered SERP. When this document says a site "appears for" a term, it means the site
  was in that result set. It does not mean it ranks first, and I cannot tell you what does.

### How recommendations are ranked

By **observed evidence density**, not by demand. A term recommended here appeared as a
literal Google autocomplete suggestion, or in a search result set I retrieved, or on a
page I opened. Terms are ranked higher when more independent observations support them.

This is a real limitation and it cuts both ways: an autocomplete suggestion proves a
query exists but says nothing about how often it is typed. Conversely, a term with no
autocomplete suggestion may still have volume — autocomplete suppresses long-tail and
low-frequency strings. **Absence of a suggestion is weak evidence of absence, not proof.**

Anything below labelled **[UNTESTED GUESS]** has no captured evidence and is my
inference. Treat those as hypotheses to check later, not as findings.

### Evidence notation

- `AC:` — a verbatim Google autocomplete suggestion returned for the stated seed.
- `SERP:` — a page that appeared in a WebSearch result set for the stated query.
- `FETCH:` — a page or API response I retrieved directly.

---

## 2. Per-page recommendations

### `/` — Homepage

- **Recommended title:** *Atlas Six Notes — Essays, Comparisons and Guides to Olivie
  Blake's Atlas Trilogy* (adjust to the chosen site name, section 3)
- **Primary term:** the site name itself, plus `the atlas six` as a brand-adjacent anchor
- **Evidence:** `AC: "atlas six"` → `atlas six series`, `atlas six book`, `atlas six
  trilogy`, `atlas six characters`, `atlas six summary`, `atlas six reviews`, `atlas six
  book 2`, `atlas six age rating`, `atlas six book order`. The head term is real and has
  a wide suggestion fan.
- **Note:** do not try to rank the homepage for `the atlas six`. Wikipedia, the publisher
  and the author's own site occupy that (`SERP: "books like The Atlas Six"` and
  `SERP: "The Atlas Six reading order trilogy short story"` both returned
  en.wikipedia.org, panmacmillan.com, read.macmillan.com and olivieblake.com). The
  homepage's job is to route to the essays.

### `/about` and `/sources`

No keyword targeting. These are trust pages. `AC: "atlas six fan site"` returned **zero
suggestions**, which is honest evidence that nobody searches for a fan site by that
phrase — do not build these pages for search.

---

### Analysis pages

#### `/analysis/the-elimination-mechanic`

- **Recommended title:** *One of the Six Must Die: What The Atlas Six's Elimination
  Premise Does to the Reader*
- **Primary term:** none defensible. **This page has no keyword.**
- **Evidence:** `AC: "atlas six elimination"` → **zero suggestions**.
  `AC: "atlas six one must die"` → **zero**. `AC: "atlas six kill one"` → **zero**.
  `AC: "the atlas six morally grey"` → **zero**. `AC: "atlas six themes"` → returned only
  `atlas six themes` itself plus unrelated `atlas 5 configurations`.
- **Secondary terms with actual evidence** — pivot the page to absorb these:
  - `the atlas six who dies` — `AC: "the atlas six who dies"` returned itself as a
    suggestion (the only one).
  - `atlas six ending explained` — `AC: "atlas six explained"` → `atlas six ending
    explained`; `AC: "atlas six ending"` → `atlas six ending explained`, `the atlas six
    ending explained reddit`, `does the atlas six ending on a cliffhanger`.
- **Verdict:** keep the essay, it is the strongest differentiator content, but it will
  earn traffic through internal links and sharing, not search. See section 5.

#### `/analysis/is-atlas-a-villain`

- **Recommended title:** *Is Atlas Blakely the Villain of The Atlas Six?*
- **Primary term:** `the atlas six dalton explained` / `atlas six dalton`
- **Evidence:** `AC: "atlas six explained"` → **`the atlas six dalton explained`**.
  `AC: "atlas six dalton"` → `the atlas six dalton explained`, `the atlas six dalton
  ellery`, `the atlas six characters dalton`. `AC: "dalton ellery"` → `dalton ellery the
  atlas six`, `dalton ellery fanart`.
- **The slug's own term has no evidence.** `AC: "is atlas a villain"` returns *Toy Story
  5*, *Greek mythology*, *BioShock*, *Yu-Gi-Oh's Jack Atlas* — not this book at all.
  `AC: "atlas blakely villain"` → **zero**. `AC: "the atlas six is atlas the villain"` →
  **zero**. `AC: "is atlas blakely"` → **zero**. `AC: "atlas blakely"` returns
  `atlas blakely fanart` and then chiropractic results (`atlas misalignment symptoms`).
- **Slug recommendation: change it.** `is-atlas-a-villain` is un-disambiguated against an
  enormous field of unrelated Atlases. Use **`/analysis/is-atlas-blakely-the-villain`**
  and put "The Atlas Six" in the title tag so the page never appears without the series
  name attached.
- **Better still, consider merging this page with the Dalton angle**, which is where the
  observed demand for explanation actually sits.

#### `/analysis/is-anyone-meant-to-be-likeable`

- **Recommended title:** *Are You Supposed to Like Anyone in The Atlas Six?*
- **Primary term:** `is the atlas six good` / `is atlas six worth reading`
- **Evidence:** `AC: "is the atlas six"` → `is the atlas six good`, `is the atlas six a
  good book`. `AC: "is atlas six worth reading"` → `is atlas six worth reading`, `is the
  atlas six series worth reading`. `AC: "atlas six hard to read"` → `is the atlas six
  hard to read`. `AC: "atlas six review"` → `atlas six review reddit`, `the atlas six
  review no spoilers`, `the atlas six parent review`.
- **The slug's own framing has zero evidence.** `AC: "atlas six likeable"` → **zero**.
  `AC: "atlas six unlikeable characters"` → **zero**. `AC: "atlas six characters
  annoying"` → **zero**. `AC: "the atlas six slow"` → **zero**.
- **Slug recommendation:** the "likeable characters" frame is a reader-discourse frame,
  not a search frame. Retitle around the question people actually type. Either fold this
  into `/guides/new-reader-guide` as its central argument, or rename the slug to
  **`/analysis/is-the-atlas-six-worth-reading`** and argue the likeability point inside
  it. That preserves the essay while attaching it to observed queries.
- **Competition note:** `SERP: "The Atlas Six ending explained"` returned a Medium essay
  ("'The Atlas Six' series started strong, but now I'm conflicted"), Paste Magazine and
  Goodreads Q&A. Opinionated reader-reaction writing does surface here. This is winnable.

#### `/analysis/what-dark-academia-actually-means`

- **Recommended title:** *What "Dark Academia" Actually Means — and Where The Atlas Six
  Sits in It*
- **Primary terms:** `the atlas six genre`, `atlas six dark academia`
- **Secondary:** `what is dark academia book genre`, `adult dark academia books`,
  `dark academia books for adults`
- **Evidence:** `AC: "the atlas six genre"` → `the atlas six book genre`, `the atlas six
  series genre`, `the atlas six olivie blake genre`. `AC: "atlas six dark academia"` →
  `atlas six dark academia`, `dark academia books for beginners`. `AC: "what is dark
  academia"` → `what is dark academia book`, `what is dark academia genre`, `what is dark
  academia fiction`, `what is dark academia book genre`. `AC: "adult dark academia"` →
  `adult dark academia books`, `young adult dark academia books`, `best adult dark
  academia books`, `new adult dark academia books`.
- **This is the strongest of the four analysis pages by evidence.** The adult/YA split is
  a live query pattern: `AC: "is the atlas six"` → **`is the atlas six ya`**. The brief's
  insistence on the adult framing (and the protocol's note that SuperSummary mislabels it
  YA) is directly answerable demand.
- **Competition:** the genre head term is saturated by listicles — `SERP: "The Atlas Six
  vs The Secret History dark academia comparison"` returned surprisecastle.com,
  bookdot.app, darkacademiareads.com, thefantasyreviews.com and a Goodreads shelf. Do not
  chase `dark academia books`. Chase **`the atlas six genre`**, where the series name
  narrows the field.

---

### Comparison pieces

This is the section with the best evidence-to-competition ratio on the whole site.

#### `/compared/the-secret-history`

- **Recommended title:** *The Atlas Six vs The Secret History: What It Borrows and What
  It Changes*
- **Primary term:** `the atlas six vs the secret history` — **zero autocomplete
  suggestions**, but see below
- **Evidence for the pairing:** `AC: "the secret history vs"` → `the secret history vs
  babel`, `the secret history and if we were villains`, `the secret history and dark
  academia`, `the secret history vs the goldfinch`. So "X vs The Secret History" is a
  live query *shape*. `SERP: "The Atlas Six vs The Secret History dark academia
  comparison"` returned **ten results and not one of them is a page about that
  comparison** — they are generic dark-academia listicles and standalone reviews.
- **This is the clearest content gap I found.** The comparison is universally asserted
  (`SERP: "books like The Atlas Six"` surfaced it repeatedly) and nobody has written the
  page.
- **Secondary:** `books like the secret history` (`AC: "books like the secret history"` →
  `books like the secret history reddit`, `books like the secret history and if we were
  villains`, `books like the secret history and babel`, `best books like the secret
  history`) — target this from inside the page, not as the H1.

#### `/compared/if-we-were-villains`

- **Recommended title:** *The Atlas Six and If We Were Villains: The Same Book with
  Different Weapons*
- **Primary term:** `books like if we were villains`
- **Evidence:** `AC: "books like if we were villains"` → `books like if we were villains
  and the secret history`, `books similar to if we were villains`, `dark academia books
  like if we were villains`, `books if you like if we were villains`. `AC: "if we were
  villains vs"` → `if we were villains vs the secret history`, `if we were villains vs the
  secret history reddit`. `SERP: "books like The Atlas Six"` named *If We Were Villains*
  as a top recommendation.
- **Strong.** Keep as planned.

#### `/compared/ninth-house`

- **Recommended title:** *The Atlas Six vs Ninth House: Two Very Different Secret
  Societies*
- **Primary term:** `books like ninth house`
- **Evidence:** `AC: "books like ninth house"` → `books like ninth house and hell bent`,
  `books like ninth house reddit`, `dark academia books like.ninth house`, `fantasy books
  like ninth house`, `books if you like ninth house`. `AC: "ninth house"` → `ninth house
  leigh bardugo`, `ninth house series`, `ninth house book 3`.
- **Caution:** `AC: "ninth house"` is heavily contaminated by astrology (`ninth house
  astrology` was the third suggestion). Always pair the term with the author or the Atlas
  title in titles and meta descriptions.

#### `/compared/babel`

- **Recommended title:** *The Atlas Six and Babel: Knowledge, Institutions, and Who Pays*
- **Primary term:** `the secret history vs babel` / `dark academia books like babel`
- **Evidence:** `AC: "the secret history vs"` → **`the secret history vs babel`**.
  `AC: "books like the secret history"` → **`books like the secret history and babel`**.
  `AC: "dark academia books like"` → **`dark academia books like babel`**. `SERP: "books
  like The Atlas Six"` listed *Babel* among similar titles.
- **Warning:** `AC: "babel olivie blake"` → **zero suggestions**. Nobody connects Babel to
  Blake directly. The connection runs through dark academia, not through the author.
  Frame the page accordingly, and expect it to be the weakest of the four.
- **Sourcing warning:** the content plan's own rule applies hard here — *Babel* is by
  R. F. Kuang and is not in the protocol's source table at all. If you cannot source it to
  the same standard, the plan says skip it. **Flagging this as a likely cut.**

#### `/compared/not-harry-potter`

- **Recommended title:** *No, The Atlas Six Is Not "Harry Potter for Adults"*
- **Primary term:** `atlas six harry potter`
- **Evidence:** `AC: "atlas six harry potter"` → `atlas six harry potter`, **`the atlas
  six harry potter fanfiction`**. `AC: "dark academia books like"` → `dark academia books
  like harry potter`. `AC: "olivie blake"` → **`olivie blake dramione`**, **`olivie blake
  fanfiction`**, **`olivie blake ao3`**.
- **This changes the page.** The Harry Potter association in search is *not* readers
  asking "is this like Harry Potter". It is the well-known fact that Blake wrote Dramione
  fanfiction — that is what the autocomplete cluster is about. `AC: "is the atlas six like
  harry potter"` → **zero suggestions**. `AC: "the atlas six harry potter comparison"` →
  **zero suggestions**.
- **Recommendation:** the brief is right that a similarity listicle would be shallow, but
  the contrast piece as scoped is aimed at a question nobody asks. The live query is about
  the *author's fanfic background*, which is a different and more interesting essay — and
  one that is well documented in High-tier sources. Consider re-scoping to
  **`/compared/not-harry-potter`** kept as-is in slug but retitled around "Blake came from
  Dramione fanfic — here is what that actually means for this book, and why it is not a
  Harry Potter read-alike." That serves both clusters honestly.
- **Trademark note:** keep "Harry Potter" out of the slug and the site name. It is in the
  slug's negation form already (`not-harry-potter`), which is fine as commentary, but do
  not put it in a domain or brand.

---

### Guides

#### `/guides/reading-order`

- **Recommended title:** *The Atlas Six Reading Order — All Three Books Plus the Short
  Story*
- **Primary term:** `atlas six reading order`
- **Secondary:** `atlas six book order`, `the atlas six series order`, `what order to read
  the atlas six`, `atlas six trilogy order`, `olivie blake books in order`
- **Evidence:** `AC: "atlas six reading order"` → `atlas six reading order`, `atlas six
  book order`. `AC: "atlas six order"` → `atlas six series order`, `atlas six reading
  order`, `atlas six trilogy order`. `AC: "the atlas six"` → `the atlas six series order`.
  `AC: "atlas six book"` → `atlas six book order`. `AC: "what order do you read the
  atlas"` → **`what order to read the atlas six`**. `AC: "the atlas six reading guide"` →
  `the atlas six reading order`. `AC: "olivie blake books"` → `olivie blake books in
  order`, `olivie blake book series in order`.
- **Highest evidence density of any Tier 1 page.** The term appears from six independent
  seeds.
- **Short story — direct evidence:** `AC: "atlas six short story"` → **`sacred hospitality
  an atlas six short story olivie blake`** and **`sacred hospitality an atlas six short
  story`**. `AC: "sacred hospitality atlas six"` returns the same two. Autocomplete
  confirms the title string "Sacred Hospitality" is associated with the series. **This is
  evidence that the query exists, not verification of the story's canonical placement** —
  the content plan's instruction to verify placement before stating it still stands.
- **Competition warning — this one is real.** `SERP: "The Atlas Six reading order trilogy
  short story"` returned **panmacmillan.com's own "books in order" blog post** and
  **olivieblake.com/the-atlas-series**, plus Amazon, Barnes & Noble, Wikipedia, FictionDB
  and readersfort.com. `FETCH: olivieblake.com/the-atlas-series` confirms the author's
  site is a dedicated series hub. You are competing against the author and the publisher
  for their own metadata. **Win on the short story and the "do I need it" question**, which
  the publisher's list handles poorly, not on the bare 1-2-3 ordering.
- **Also note:** `AC: "the atlas six standalone"` → **`is the atlas six a standalone
  book`**, and `AC: "should i read the atlas six"` → **`can you read the atlas six as a
  standalone`**. Answer these on this page. They are the same intent and nobody owns them.

#### `/guides/new-reader-guide`

- **Recommended title:** *Should You Read The Atlas Six? A Spoiler-Free Guide to What
  You're Getting Into*
- **Primary term:** `is the atlas six worth reading`
- **Secondary (all evidenced, and this page should absorb all of them):**
  - `atlas six age rating` — `AC: "atlas six"` → `atlas six age rating`;
    `AC: "atlas six age rating"` → `atlas six book age rating`, `the atlas six age rating
    common sense media`, `the atlas six age appropriate`, `the atlas six series age
    rating`. `AC: "the atlas six"` → `the atlas six age rating` (third suggestion on the
    exact head term).
  - `is the atlas six spicy` — `AC: "is the atlas six"` → **`is the atlas six spicy`
    (first suggestion)**; `AC: "atlas six spicy"` → `atlas six spicy level`, `atlas six
    spice level`, `the atlas six series spicy`.
  - `atlas six trigger warnings` — `AC: "atlas six trigger warnings"` → itself plus `the
    atlas six content warnings`.
  - `does the atlas six have romance` / `the atlas six love triangle` — `AC: "the atlas
    six romance"` → `the atlas six love interest`, `the atlas six love triangle`, `is
    there romance`.
  - `is the atlas six lgbt` — `AC: "the atlas six lgbt"` → `the atlas six lgbt
    characters`, `the atlas six gay characters`, `does the atlas six have lgbt
    characters`; `AC: "is the atlas six"` → `is the atlas six lgbt`, `is the atlas six
    queer`.
  - `the atlas six parents guide` — `AC: "the atlas six parents guide"` → itself plus `the
    atlas six parent review`; `AC: "the atlas six common sense media"` → `the atlas six
    age rating common sense media`.
- **Evidence for primary:** `AC: "is atlas six worth reading"` → `is atlas six worth
  reading`, `is the atlas six series worth reading`. `AC: "is the atlas six"` → `is the
  atlas six good`, `is the atlas six a good book`. `AC: "should i read the atlas six"` →
  itself.
- **This is the highest-opportunity page on the site** and the content plan under-scopes
  it badly. See section 5.
- **Competition:** `SERP: "The Atlas Six age rating is it YA or adult"` returned
  ageratingjuju.com (a generic age-rating farm), Junior Library Guild, two Goodreads Q&A
  threads and several personal review blogs. **No authoritative fan page owns this.** The
  Goodreads Q&A presence is a strong tell — when readers resort to asking a question on
  Goodreads, no page answered it.

#### `/guides/books-like-the-atlas-six`

- **Recommended title:** *Books Like The Atlas Six — 5 Dark Academia Reads, and Why Each
  One Works*
- **Primary term:** `books like the atlas six`
- **Secondary:** `books similar to the atlas six`, `atlas six similar books`
- **Evidence:** `AC: "books like the atlas six"` → `books like the atlas six`, `books
  similar to the atlas six`. `AC: "books similar to the atlas six"` → returns both forms.
  `AC: "atlas six similar"` → **`atlas six similar books`**.
- **Competition — and the gap:** `SERP: "books like The Atlas Six"` returned
  **romance.io, goodbooks.io, similartobooks.com, bookdna.com, meetnewbooks.com,
  whatshouldireadnext.com and a Goodreads "similar books" page**. Every one of these is an
  algorithmic recommendation engine. Not one is an editorial piece that argues *why* a
  book is a good follow-on. That is exactly the site's stated differentiator, and it is an
  unusually soft competitive field for a term with this much autocomplete support.
- **Slug:** correct as-is. This is the one head term worth targeting directly.
- **Watch for:** `AC: "what to read after the atlas six"` returned **zero** on-topic
  suggestions (it drifted to `what to read after atla`, the cartoon). Do not build a
  separate "what to read after" page.

---

### Characters

#### `/characters` (index)

- **Recommended title:** *The Atlas Six Characters — Who's Who and What Each One Is For*
- **Primary term:** `atlas six characters`
- **Evidence:** `AC: "atlas six"` → `atlas six characters` (5th suggestion on the head
  term). `AC: "atlas six characters"` → `atlas six characters powers`, `atlas six
  characters art`, `atlas six characters age`, `atlas six character illustrations`, `atlas
  six characters names`, `atlas six character pictures`, `atlas six character drawings`,
  `atlas six character portraits`, `the atlas six characters pictures and names`.
- **Read that list carefully: seven of the nine suggestions are about *images*.** Art,
  illustrations, pictures, drawings, portraits, "pictures and names". The dominant intent
  behind `atlas six characters` is visual. The content plan specifies **placeholder art**
  (`05-legal-and-placeholders.md`), which means this page cannot serve the dominant
  intent and should not be expected to.
- **The other two are `powers` and `age`.** `age` is explicitly ceded by the plan (correct
  — it is the highest hallucination risk). `powers` is evidenced:
  `AC: "atlas six powers"` → `atlas six powers explained`, `atlas six characters powers`,
  `atlas six tristan powers`, `atlas six callum powers`. `AC: "atlas six explained"` →
  **`atlas six powers explained`**.
- **Recommendation:** target **`atlas six characters powers`** on the index, not `atlas
  six characters`. The framing-and-interpretation approach the plan mandates is compatible
  with a "what each ability is *for* in the story" page, and that is the one slice of the
  character intent the site can both source and differentiate.

#### `/characters/[name]` — per-character pages

Autocomplete presence varies enormously across the six. This should change how much
effort each page gets.

| Character | Autocomplete evidence | Assessment |
| --- | --- | --- |
| **Nico de Varona** | `AC: "nico de varona"` → `nico de varona atlas six`, `nico de varona and gideon`, `nico de varona fanart`, `is nico de varona gay`, `who does nico de varona end up with`. `AC: "atlas six nico"` → `nico and libby`, `nico and gideon`, `nico death`, `is nico gay` | **Strongest.** Clean, on-topic, high-intent |
| **Libby Rhodes** | `AC: "libby rhodes"` → `libby rhodes and nico de varona`, `libby rhodes and tristan caine`, `libby rhodes power`, `libby rhodes age`. `AC: "atlas six libby"` → `libby and nico`, `libby and tristan`, `atlas six who does libby end up with` | **Strong**, but contaminated by `libby rhodes wwe`, `libby rhodes cody`, `libby rhodes linkedin` |
| **Parisa Kamali** | `AC: "parisa kamali"` → `parisa kamali atlas six`, `parisa kamali powers`, `parisa kamali quotes`, `parisa kamali fanart`. `AC: "atlas six parisa"` → `parisa brother`, `parisa and dalton` | **Strong.** Contaminated by `parisa kamali imf`, a real economist |
| **Callum Nova** | `AC: "callum nova"` → `callum nova the atlas six`, `callum nova and tristan caine`, `callum nova powers`, `callum nova quotes`, `callum nova wiki`, `does callum nova die` | **Strong.** Note `callum nova wiki` — Fandom owns this intent |
| **Tristan Caine** | `AC: "tristan caine"` → `tristan caine the predator`, `tristan caine and morana`, `tristan caine and morana vitalio` — **a different book series entirely** (RuNyx's Dark Verse). Only `AC: "atlas six tristan"` → `atlas six tristan powers`, `tristan and callum`, `tristan and libby` recovers the right intent | **Name collision.** Never publish this page without "The Atlas Six" in the title tag |
| **Reina Mori** | `AC: "reina mori"` → Google **corrected the query to "raina morris"** and returned ten results about a completely unrelated person. `AC: "atlas six reina"` → only `atlas six reina mori`, two suggestions total | **Weakest by a wide margin.** Almost no search presence |

- **Slug recommendation:** the plan's `/characters/[name]` is fine, but the **title tags
  must carry the series name on every one of the six**, not just as a template nicety.
  Tristan Caine and Reina Mori are unusable without it.
- **Competition:** `SERP: ""The Atlas Six" characters powers explained guide"` returned
  **SuperSummary's character list AND character analysis pages, TV Tropes' Characters/
  TheAtlasSeries, the Fandom wiki, characterslist.com, and Pan Macmillan's own "which
  Atlas Six magician are you" quiz.** That is four established reference properties plus
  the publisher. This is the most crowded slot in the Tier 1 set.
- **Fandom depth, measured** (`FETCH: the-atlas-six.fandom.com/api.php`): the wiki has
  **33 main-namespace pages total**. Character article sizes: Nico de Varona 11,665 bytes,
  Libby Rhodes 9,473, Tristan Caine 9,001, Callum Nova 8,292, Reina Mori 6,992, Parisa
  Kamali 6,822, Atlas Blakely 6,120, Alexandrian Society 6,081. Book pages are thin: The
  Atlas Six (book) 4,331, The Atlas Complex 2,240, **The Atlas Paradox 1,720**.
  - *This refines the protocol doc's note:* 33 pages, not 29, and not 17 characters —
    17 is roughly the count once the redirects, ability-type stubs and Forum pages are
    excluded. The full title list is: Alexandrian Society, Animator, Atlas Blakely, Belen
    Jiménez, Callum Nova, Dalton Ellery, Empath, Ezra Fowler, Forum, Gideon Drake, Illusionist,
    Julian Rivera Pérez, Katherine Rhodes, Libby Rhodes, Main Page, Max Wolfe, Naturalist,
    Nico Varona, Nico de Varona, Nothazai, Parisa Kamali, Physicist, Reina Mori, Sef Hassan,
    Telepath, The Alexandrian Society, The Atlas Complex, The Atlas Paradox, The Atlas Six
    (book), The Atlas Six Wiki, The Forum, Traveler, Tristan Caine.
  - **Bearing on `uf-003`:** the wiki carries both `Nico Varona` (**28 bytes** — a
    redirect stub) and `Nico de Varona` (11,665 bytes — the real article). The fan
    community has already canonicalised on **"Nico de Varona"**, and autocomplete agrees:
    `AC: "nico de varona"` is a full ten-suggestion cluster. This is *evidence bearing on*
    the open queue item, not a resolution of it — the ledger and the books still decide.

---

### News

`/news/adaptation` is correctly cut. But note the demand is real and persistent:
`AC: "the atlas six"` → **`the atlas six movie`** (9th suggestion on the head term).
`AC: "atlas six tv show"` → `atlas six tv show release date`, `atlas six tv show cast`.
`AC: "atlas six adaptation"` → `the atlas six tv adaptation`. `AC: "atlas six series"` →
`atlas six series tv`.

This is one of the better-evidenced query clusters on the whole list, and the site can say
nothing about it (`uf-014`). That is the right call under the protocol and it costs real
traffic. Revisit the moment a citable source appears.

---

## 3. Site name candidates

Constraints applied: descriptive, fan-coded, no "official", not confusable with the
author's or publisher's properties.

**Observed collision facts used below:**
- `FETCH: olivieblake.com/the-atlas-series` — the author's own site brands the series as
  **"The Atlas Series"** and **"The Atlas Trilogy"** (it sells "The Atlas Trilogy Boxed
  Set"). Both strings are off-limits as a site name.
- `SERP:` the publisher hub is **panmacmillan.com** with a dedicated Atlas blog section,
  and **read.macmillan.com/torforge/the-atlas-six/**. Avoid anything Tor- or Macmillan-
  adjacent.
- `AC: "alexandrian society"` → **`alexandrian society glasgow`**, **`glasgow university
  alexandrian society`**, `alexandria society of cardiology`. Real-world organisations
  already use this name.
- `AC: "medeian"` → Google silently corrected to **"median"** and returned ten results
  about salaries and nerves. The in-universe term has effectively no search footprint.
- `AC: "atlas six fan site"`, `AC: "six initiates"`, `AC: "atlas six reading room"`,
  `AC: "medeian society"` → all **zero suggestions** (no incumbent using these).

| # | Candidate | Evidence-based assessment | Trademark risk |
| --- | --- | --- | --- |
| 1 | **Atlas Six Notes** | Descriptive, contains the head term, reads as commentary not as a brand. `AC: "the atlas six notes"` → `the atlas six cliff notes` — adjacent but not occupied | **Low.** Nominative use of a title plus a commentary noun is the safest shape |
| 2 | **Notes on The Atlas Six** | Same as above, even more explicitly commentary-framed. Slightly clumsy as a domain | **Lowest** |
| 3 | **The Atlas Six Reading Room** | `AC` returned zero — unoccupied. Warm, fan-coded, signals guides and recaps | **Low** |
| 4 | **Atlas Six Annotated** | Signals interpretation directly. `AC: "atlas annotated"` returned only `atlas shrugged annotated` — clear | **Low** |
| 5 | **The Unofficial Atlas Six Companion** | Maximum disclaimer built into the name. "Companion" is a recognised category for this content type | **Low**, but "Companion" is a term publishers use for licensed guides — a reader could briefly assume it is authorised, which cuts against the "unofficial" in the same breath. Mild |
| 6 | **Six Initiates** | `AC` zero. Evocative, fan-coded, no title in the name at all | **Lowest on TM, worst on discovery** — nothing connects it to the series in a search result |
| 7 | **The Alexandrian Annex** | Fan-coded and pretty | **Elevated.** Collides with real Alexandrian Societies (Glasgow University, per autocomplete) and leans on in-universe branding |
| 8 | **Medeian** / **The Medeian** | — | **Avoid outright.** Google auto-corrects the word to "median". The site would be unfindable by name |

**Names to rule out explicitly:** anything containing *The Atlas Series*, *The Atlas
Trilogy*, *official*, *Tor*, *Macmillan*, *Olivie Blake's* (possessive implies
endorsement), or *Harry Potter*.

### My pick: **Atlas Six Notes**

Reasons, in order:

1. It contains the head term, which every other candidate except #2–5 sacrifices. With no
   volume data available, keeping the series name in the brand is the single most
   defensible discoverability decision I can make on evidence alone.
2. "Notes" is unambiguously commentary. It matches what the site actually is —
   interpretation essays, comparisons, recaps — and it does not promise reference
   completeness the way "Wiki", "Encyclopedia", "Database" or "Guide" would. That aligns
   with the positioning in `01-project-brief.md`: do not fight the wiki on its ground, and
   do not imply you are one.
3. It is not confusable with "The Atlas Series" or "The Atlas Trilogy", the two strings
   the author's own site uses.
4. It survives the Tristan Caine / Reina Mori disambiguation problem: every page title
   will carry the series name because the site name does.

Second choice: **The Atlas Six Reading Room**, if a warmer, more community-flavoured tone
is wanted. Same benefits, slightly weaker in a narrow title tag.

---

## 4. Question-shaped queries worth answering

All of these are **verbatim Google autocomplete suggestions** I retrieved. None is
invented. Grouped by which page should answer them.

### High-intent, no strong incumbent observed

| Question (verbatim autocomplete) | Seed that produced it | Page |
| --- | --- | --- |
| `is the atlas six a standalone book` | `the atlas six standalone` | reading-order |
| `can you read the atlas six as a standalone` | `should i read the atlas six` | reading-order |
| `what order to read the atlas six` | `what order do you read the atlas` | reading-order |
| `how many books in atlas six series` | `how many atlas six books` | reading-order |
| `how many books will be in the atlas six series` | `how many atlas six books` | reading-order |
| `is atlas six worth reading` | itself | new-reader-guide |
| `is the atlas six series worth reading` | `is atlas six worth reading` | new-reader-guide |
| `is the atlas six good` | `is the atlas six` | new-reader-guide |
| `is the atlas six ya` | `is the atlas six` | new-reader-guide / dark-academia |
| `is the atlas six spicy` | `is the atlas six` (1st suggestion) | new-reader-guide |
| `is the atlas six hard to read` | `atlas six hard to read` | new-reader-guide |
| `does the atlas six have romance` | `why does the atlas six` | new-reader-guide |
| `does the atlas six have lgbt characters` | `why does the atlas six` | new-reader-guide |
| `does the atlas six have spice` | `why does the atlas six` | new-reader-guide |
| `does the atlas six get better` | `why does the atlas six` | new-reader-guide |
| `does the atlas six ending on a cliffhanger` | `atlas six ending` | new-reader-guide |
| `does the atlas six have a happy ending` | `why does the atlas six` | new-reader-guide |
| `what is the atlas six about` | itself | homepage / new-reader-guide |
| `what is the atlas six based on` | `what is the atlas six about` | dark-academia essay |
| `the atlas six book club questions` | itself | new-reader-guide (or a small standalone) |
| `the atlas six discussion questions` | `atlas six discussion questions` | as above |

### Explanation-intent — Goodreads Q&A currently absorbs these

`SERP: "The Atlas Six ending explained"` returned **two Goodreads Q&A threads** and a
TikTok discovery page. When a question's best answer is a Goodreads thread, no page owns it.

| Question | Seed | Note |
| --- | --- | --- |
| `atlas six ending explained` | `atlas six explained`, `atlas six ending` | Tier 2 `/plot` territory — blocked on owner verification |
| `the atlas six ending explained reddit` | `atlas six ending` | Reddit modifier = people distrust the existing pages |
| `the atlas six dalton explained` | `atlas six explained` | **Best single opportunity in this group.** Pair with `/analysis/is-atlas-blakely-the-villain` |
| `atlas six powers explained` | `atlas six explained` | `/characters` index |
| `the atlas six who dies` | itself | Spoiler-gated; Tier 2 |
| `who is the main character in the atlas six` | `who is the villain in the atlas six` | Answerable now from premise-level facts — good `/characters` index lead |
| `who does libby end up with` / `who does nico de varona end up with` | `atlas six libby`, `nico de varona` | Spoiler-heavy; Tier 2 |
| `is nico de varona gay` / `the atlas six gay characters` | `nico de varona`, `the atlas six lgbt` | Handle on `/guides/new-reader-guide` in the representation section, carefully and sourced |

### Genre-definition intent

`what is dark academia book genre`, `what is dark academia fiction`, `dark academia books
for adults`, `adult dark academia books`, `best adult dark academia books`, `dark academia
books for beginners` — all verbatim from seeds `what is dark academia`, `adult dark
academia`, `dark academia books`, `atlas six dark academia`. These feed
`/analysis/what-dark-academia-actually-means`.

---

## 5. Gaps and warnings

### Warning 1 — two of the four analysis slugs target terms with zero observed evidence

`/analysis/the-elimination-mechanic` and `/analysis/is-anyone-meant-to-be-likeable` are
built on phrasings that returned **no autocomplete suggestions at all** across six
separate seed attempts each (`atlas six elimination`, `atlas six one must die`, `atlas six
kill one`; `atlas six likeable`, `atlas six unlikeable characters`, `atlas six characters
annoying`, `the atlas six slow`, `the atlas six morally grey`, `the atlas six too many
characters`).

**This does not mean the essays are wrong.** The brief calls analysis the core
differentiator and I agree with that on the competitive evidence. It means these two pages
should be planned as *link-and-share assets*, not as search entry points, and their titles
should be rewritten to attach to evidenced terms (`who dies`, `ending explained`, `worth
reading`) rather than to the internal editorial framing. Do not measure their success by
search traffic.

### Warning 2 — `/guides/reading-order` faces the publisher and the author

`SERP:` for reading order returned **panmacmillan.com's own books-in-order blog post** and
**olivieblake.com/the-atlas-series**, which `FETCH` confirms is a dedicated series hub.
This is the one Tier 1 page where the incumbent is the rights holder. The bare ordering is
unwinnable. The *standalone-or-not* and *short-story placement* questions are winnable and
are where the page's value is. Rewrite the page's centre of gravity accordingly.

### Warning 3 — `/characters/*` is the most crowded slot and partly serves an intent the site can't serve

Four established reference properties (SuperSummary character list *and* character
analysis, TV Tropes, Fandom, characterslist.com) plus a publisher quiz already occupy it.
Separately, **seven of nine autocomplete suggestions for `atlas six characters` are about
images** — art, fanart, illustrations, portraits, pictures, drawings — and the site ships
placeholder art by design. The plan's instinct to cede stat-block ground is right; extend
it. Keep the pages short, lead on the "what is this character for" framing as instructed,
target `atlas six characters powers` on the index, and do not invest essay-length effort
here.

### Warning 4 — `/compared/babel` is the weakest comparison and may fail the sourcing rule

`AC: "babel olivie blake"` → zero. The Babel association exists only through the dark
academia category, not through this book directly. Combined with the fact that *Babel* is
not in the protocol's source table, the content plan's own instruction ("if you cannot
source the comparison book to the same standard, skip the page and note it") probably
applies. **Recommend cutting it from Tier 1** and reallocating the effort to
`/compared/the-secret-history`, which is the strongest gap on the site.

### Warning 5 — `/compared/not-harry-potter` is aimed at a question nobody asks

`AC: "is the atlas six like harry potter"` → zero. `AC: "the atlas six harry potter
comparison"` → zero. The actual Harry Potter cluster in search is about **Blake's Dramione
fanfiction background** (`AC: "olivie blake"` → `olivie blake dramione`, `olivie blake
fanfiction`, `olivie blake ao3`, and `AC: "atlas six harry potter"` → `the atlas six harry
potter fanfiction`). The brief's reasoning for writing a contrast piece is sound on
credibility grounds, but the search evidence points at a different and better essay.
Re-scope, or accept that this page is a credibility asset with no search role.

### Gap 1 — the biggest opportunity is a page the plan does not have

The content-warnings / age-rating / spice / representation cluster is the densest,
most-repeated, highest-intent evidence I gathered. `the atlas six age rating` appears as a
suggestion on **the bare head term `the atlas six`** — third position. `is the atlas six
spicy` is the **first** suggestion for `is the atlas six`. The cluster recurs across at
least nine independent seeds.

And the competition is weak: a generic age-rating content farm, Junior Library Guild,
personal blogs, and — tellingly — **two Goodreads Q&A threads**, which means readers are
not finding an answer.

The plan folds all of this implicitly into `/guides/new-reader-guide`, which is scoped as
"spoiler-free should I read this". **Scope it explicitly**, or split off a dedicated
**`/guides/content-warnings`** page. This is also low-hallucination-risk content: it is
premise-level and much of it is answerable from publisher framing and the adult/YA
distinction the protocol already documents.

One caution: the protocol's `uf` discipline applies. Content warnings that require
scene-level knowledge (specific depictions) are exactly the material the protocol says
only exists in Medium/Low sources. Write the page around *what kind of book this is* and
the adult framing, source the specifics properly or hedge them, and queue what you cannot
confirm.

### Gap 2 — `the atlas six dalton explained` is an unclaimed explanation query

It appeared as a suggestion for the generic seed `atlas six explained`, which means it is
one of the most common completions of "atlas six explained". It is a character-confusion
query, it is squarely in interpretation territory, and no competitor page targets it. Fold
it into the Atlas/villain essay or give it its own page once the plot pages unblock.

### Gap 3 — adaptation demand is strong and the site is correctly silent

`the atlas six movie` is a top-ten suggestion on the head term itself. `atlas six tv show
release date` and `atlas six tv show cast` are both live. The protocol blocks the page and
that is the right call. Flagging it so the cost of the decision is visible: this is
probably the single largest evidenced query cluster the site is choosing not to serve.

---

## Appendix — raw autocomplete captures

173 distinct seed queries were run against
`https://suggestqueries.google.com/complete/search?client=firefox&q=<query>` on
2026-09-20. Raw JSON-derived output was captured to the session scratchpad in seven
batches (`ac1.txt` through `ac7.txt`). Every `AC:` citation in this document is a verbatim
string from those captures. Seeds that returned no suggestions are reported as such rather
than omitted, because a null result is itself evidence.
