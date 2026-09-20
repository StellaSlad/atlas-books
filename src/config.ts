/**
 * Site-wide constants.
 *
 * The name was chosen on 2026-09-20 from the keyword research. It is PROVISIONAL
 * until the trademark search clears and atlas-six-notes.com is registered --
 * docs/05-legal-and-placeholders.md has the reasoning and what remains open.
 */
export const SITE = {
  // Chosen 2026-09-20. PROVISIONAL until the trademark search clears and the
  // domain is actually registered -- see docs/05-legal-and-placeholders.md.
  name: 'Atlas Six Notes',
  // Use real typographic characters here, not HTML entities: this string is
  // rendered through an expression, which escapes entities into visible text.
  tagline: 'An unofficial guide to Olivie Blake’s Atlas trilogy',
  description:
    'Essays, comparisons and guides for readers of The Atlas Six, The Atlas Paradox and The Atlas Complex. An unofficial fan project.',
} as const;

/**
 * Authorship disclosure, rendered at the foot of every article.
 *
 * Two states, driven by `draftStatus` in the page's frontmatter, because the
 * claim differs. A page the author has not yet checked cannot say she verified
 * it. Set `draftStatus: verified` once a page has actually been read through,
 * and the wording changes by itself.
 *
 * This exists because the site's whole argument is that it tells you how sure it
 * is. A byline that overstated how a page was made would undercut the /sources
 * page sitting two clicks away.
 */
export const AUTHORSHIP = {
  verified:
    'Drafted with AI assistance, then edited, sourced and verified by the author against the cited material.',
  'needs-review':
    'Drafted with AI assistance and sourced against the cited material. The author has not yet completed her own read-through of this page.',
} as const;

/** Rendered in the footer of every page and on /about. Do not edit casually. */
export const DISCLAIMER =
  'This is an unofficial fan site. It is not affiliated with or endorsed by Olivie Blake, Tor Books, or Macmillan. All book titles and character names are the property of their respective owners.';

/** The homepage lead. Editorial choice, not "most recent" -- everything was
 *  published on the same day, and one of these deserves the space more. */
export const FEATURED = { collection: 'analysis', id: 'the-elimination-mechanic' } as const;

/**
 * Ordered by how people actually arrive, not by how much work went in.
 *
 *   Questions  — most visitors come with one specific question; this answers it
 *   Characters — the highest-volume browse category in the keyword research
 *   Analysis   — the site's differentiator, but browsed rather than searched
 *   Compared   — real demand, but a need that arrives after finishing the book
 *   Guides     — mostly reachable through Questions already
 *   About      — last, as it should be
 */
export const NAV = [
  { href: '/guides/questions/', label: 'Questions' },
  { href: '/characters/', label: 'Characters' },
  { href: '/analysis/', label: 'Analysis' },
  { href: '/compared/', label: 'Compared' },
  { href: '/guides/', label: 'Guides' },
  { href: '/about/', label: 'About' },
] as const;

/** Spoiler banner copy, keyed by the frontmatter value. */
export const SPOILER_COPY = {
  none: {
    label: 'Safe for new readers',
    body: 'Nothing on this page spoils the plot of any book in the trilogy.',
    tone: 'safe',
  },
  book1: {
    label: 'Spoilers for The Atlas Six',
    body: 'This page discusses events from book one. Read on only if you have finished it.',
    tone: 'warn',
  },
  book2: {
    label: 'Spoilers for The Atlas Paradox',
    body: 'This page discusses events from book two, and therefore book one as well.',
    tone: 'warn',
  },
  book3: {
    label: 'Spoilers for The Atlas Complex',
    body: 'This page discusses events from the end of the trilogy.',
    tone: 'warn',
  },
} as const;
