# 05 — Legal Guardrails and the Placeholder Art System

This is general practice, not legal advice. A lawyer review before any commercial
step is still worthwhile.

## Hard rules

- **Summarize in original wording.** Never reproduce substantial verbatim passages
  from the novels. Not as an epigraph, not as a pull quote, not as "just one line
  to set the tone". Zero book text on the site.
- **No official cover art, promotional images, author photos, or publisher
  marketing assets.** Do not download them, do not hotlink them, do not use them
  in Open Graph tags. This includes thumbnails.
- **Disclaimer on every page footer and on the about page.**
- **Trademark-search the site name before committing to it**, given the rising
  profile of the franchise.
- **Community fan art and fan fiction belong to their creators.** If the site ever
  hosts any, credit clearly and never claim ownership. Not applicable in Phase 1.
- **No merchandise using character names or art.** Not in any phase without a
  license.

## What is fine

- Character names, and factual description of who they are. Names are not
  copyrightable and factual reference is standard fan practice.
- Plot summary in your own words.
- Criticism, analysis, commentary and comparison — this is the core of the site
  and the most defensible category of content on it.
- Linking to the publisher, to retailers, and to the author's public pages.
- Later, affiliate links to the books themselves (Bookshop.org, Amazon
  Associates). Safe category — linking to a legitimate retailer, not reproducing
  content, and publishers generally welcome it. **Phase 2, not now.**

## Exact disclaimer text

Footer, every page:

> This is an unofficial fan site. It is not affiliated with or endorsed by Olivie
> Blake, Tor Books, or Macmillan. All book titles and character names are the
> property of their respective owners.

The about page carries a longer version: the same statement, plus who runs the
site, that content is written by fans and independently sourced, that no book
text or official artwork is reproduced, and a contact route for corrections and
for rights-holder requests.

Add a corrections note to `/about`. A visible willingness to fix errors is worth
real credibility, and given how this site is researched, it is also honest.

## Placeholder art system

**Decision on record:** real character names are kept, artwork is a placeholder
for now. The owner may commission, draw, or generate character art later, based
on descriptions from the books.

Build the placeholder so that swapping in real art later is a one-line change per
character and touches no page content.

### `CharacterArt.astro`

Props: `name`, `slug`, `accent` (a per-character CSS colour), `art` (optional
path, undefined for now).

Behaviour: if `art` is set, render the image. If not, render a generated SVG
placeholder — a simple geometric sigil or monogram on the accent colour, drawn
inline, no external asset. Deterministic per slug so a character's placeholder
does not shift between builds.

Requirements:

- Same aspect ratio as the eventual real artwork, so layout does not move when
  art arrives. Pick one ratio and hold it.
- Alt text that says what it is: "Placeholder illustration for [name]". Do not
  describe a picture that does not exist.
- A small visible caption on character pages: "Original artwork coming soon."
  Readers should understand this is a deliberate placeholder, not a broken image.
- Never generate a placeholder that imitates a book cover, a publisher's design
  language, or an actor's likeness.

### Open Graph images

Site-wide OG image must be original — the site's own wordmark on a plain
background is enough. Do not generate per-character OG images from placeholder
art; a generic site card is better than shipping monograms into social previews.

## Content the agent must not produce

- Anything presenting itself as official, or as having the author's or
  publisher's involvement
- Fabricated author quotes, fabricated interview material, fabricated reviews
- A page implying the site has advance or insider information about the adaptation
- Any use of the word "official" in the site name, domain, or social handles
- Downloads of any kind: no ebooks, no excerpts, no "summary PDF"

## Naming — decided 2026-09-20 (provisional)

**Name: Atlas Six Notes. Domain: atlas-six-notes.com.**

Chosen on the keyword research in `work/keyword-research.md`. Reasons on record:

- It keeps the head term in the brand. Autocomplete confirms readers use "The
  Atlas Six" for the whole trilogy — `the atlas six series`, `the atlas six
  series order` and `the atlas six trilogy` are all live suggestions — so a
  book-one title does not misrepresent the scope.
- "Notes" reads as commentary, not reference. It does not promise the wiki-style
  completeness the brief deliberately cedes, the way *Wiki*, *Encyclopedia*,
  *Database* or *Guide* would.
- At 15 characters it costs 18 per title tag including the separator, leaving
  about 40 for the page's own headline. Longer candidates left as few as 21.
- Because the brand carries the series name, every page title self-disambiguates.
  This matters concretely: `tristan caine` autocompletes entirely to a different
  author's series, and `reina mori` gets autocorrected to an unrelated person.

**Rejected, with reasons worth keeping:**

- *Atlas Trilogy Notes* / anything with **The Atlas Series** or **The Atlas
  Trilogy** — these are the author's own branding on olivieblake.com, which sells
  "The Atlas Trilogy Boxed Set". Confirmed by direct fetch during Stage 1 and by
  autocomplete. Using them invites exactly the official-endorsement confusion this
  document exists to prevent.
- *Atlas Six Wiki* — promises the reference content the brief cedes, and would
  hand the site's own branded searches to the far more authoritative Fandom wiki.
- *The Alexandrian Annex* — collides with real-world Alexandrian Societies.
- *Medeian* — Google silently corrects it to "median". Unfindable by its own name.

### Still outstanding

**The trademark search has not been run, and the domain is not registered.** Both
remain the owner's to do. Until the search clears, treat the name as provisional:
it is wired into `src/config.ts` and `astro.config.mjs` so the site is coherent,
not because it is final.

A DNS check on 2026-09-20 found no record for `atlas-six-notes.com`,
`atlassixnotes.com` or `atlas-six-notes.org`. That is a positive signal but **not
proof of availability** — confirm at a registrar.
