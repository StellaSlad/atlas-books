# 06 — Style Guide

## Voice

Write as a reader who has thought hard about the books, for readers who have read
them. Not a wiki, not a marketing page, not a book report.

- Have a position and argue it. The differentiator is interpretation; a page that
  lists possible readings without committing to one is filler.
- Assume intelligence. This is an adult dark academia audience that reads
  criticism for fun.
- No hype voice. No "mind-blowing", "obsessed", "this book WRECKED me". It reads
  as content-farm output and undercuts the site's credibility with the fandom.
- No hedging filler either. "Many readers feel that perhaps..." is what a model
  writes when it does not know. If you do not know, the fact goes to the
  uncertain-facts queue and the sentence gets cut.
- British or American spelling — pick one, apply it everywhere, note the choice in
  the build report.

## The fact/opinion boundary must be visible

This is the most important stylistic rule on the site, and it is also a
hallucination control: the discipline of marking a sentence as interpretation
forces you to notice when you are asserting something you cannot source.

- Facts about the text: stated plainly, backed by a ledger entry.
- Interpretation: signalled in the prose ("the most convincing reading is",
  "I'd argue") and by an italic note under the `<h1>` on analysis pages —
  *This is interpretation, not a statement of what the text says.*
- Author intent: attribute explicitly to the interview source. Author commentary
  is evidence about intent, not about what happens.
- Fandom sentiment: attribute as sentiment ("readers on Goodreads frequently
  read this as..."), never as fact about the text.

## Spoiler policy

Every page declares `spoilerLevel` in frontmatter and renders a banner from it.

- `none` — safe for someone who has not started. Newcomer guide, reading order,
  most comparison pieces. Renders a "safe for new readers" note.
- `book1` / `book2` — **the page ships gated**: content blurred until the reader
  reveals it or their stored reading level covers it. Set this honestly; it is
  now a real barrier rather than a label.
- `book3` — avoid entirely in this build. The owner cannot verify Book 3.

**Prefer an inline spoiler to gating a whole page.** If one paragraph is the only
dangerous thing, wrap it in `||double pipes||` and leave the page at the level its
*rest* deserves. Gating a page that is 90% safe costs you readers who would have
been fine.

**Card callouts** highlight a block that should not read as body text:

```markdown
> [!card] Optional title
> Body text.

> [!key] The single thing to take away
> Body text.
```

Adjacent cards are grouped automatically and laid side by side on wide screens,
so two or three short cards read as a set. Use `[!card]` for parallel blocks —
this book versus that one, who should read it, what is confirmed against what is
not — and `[!key]` once per page at most, for the line you would want quoted.

Cards are for structure, not emphasis. A card around an ordinary paragraph just
makes the page noisier.

**Author material goes in a display aside** — a Markdown blockquote, with an
attribution line as a second paragraph. These render without quotation marks on
purpose: the text is paraphrase, not Blake's exact words, and dressing a
paraphrase as a quote would be a small lie in a very visible position. Always
write the attribution as "paraphrased".

Never put a spoiler in a page title, meta description, OG description, or the
first paragraph above the banner. Search snippets are read by people who have not
opted in.

## Structure

- 900–1,500 words for analysis and comparison. Guides can be shorter.
- Descriptive subheadings, not cute ones. They are navigation and SEO.
- Short paragraphs. Long ones do not survive on mobile.
- Front-load the answer. Someone landing on "reading order" wants the order
  first, not four paragraphs of context.
- Every page links to at least two others. Internal linking is most of the SEO
  benefit this site can control.
- Close each page with something to read next, not a summary of what was said.

## Formatting

- Book titles in italics: *The Atlas Six*.
- The series is a trilogy; do not call it a saga or a series of four.
- Character names exactly as verified in the ledger — check the spelling on every
  page, every time.
- Never use "YA". The publisher frames these as adult novels; SuperSummary's YA
  labelling conflicts with that and should not be repeated.
- No emoji in content. No bold-scattered listicle formatting.
- Tables where content is genuinely tabular, prose otherwise. Don't table an
  argument.

## Things that mark a page as AI-written

Avoid these. The audience is sensitive to them, and the point of the site is to
demonstrate genuine editorial capability.

- "Delve", "tapestry", "testament to", "it's important to note that"
- Rule-of-three lists everywhere
- Opening with "In the world of dark academia..."
- Symmetrical section lengths and identical paragraph rhythm
- Concluding paragraphs that restate the introduction
- Hedged non-claims stacked to fill space

## SEO copy

- Meta description: 50–160 characters, written for a human, distinct per page.
- Title tag: primary term near the front, but readable. No keyword stuffing, no
  pipe-separated keyword chains.
- Target the search intent named in the content plan. Do not invent new keyword
  targets; the owner has keyword research still to do and will refine this.
