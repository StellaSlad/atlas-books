import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** The `image()` helper Astro passes into a content-collection schema. */
type ImageFn = Parameters<
  Extract<Parameters<typeof defineCollection>[0]['schema'], Function>
>[0]['image'];
type SchemaFor = (image: ImageFn) => z.ZodTypeAny;

/**
 * THE CITATION GATE.
 *
 * `docs/02-anti-hallucination-protocol.md` requires every factual page to rest on
 * at least one High-tier source plus an independent corroborator. That rule is
 * enforced in two places:
 *
 *   1. `.min(2)` on `sources`, below -- a factual page with fewer than two cited
 *      sources fails the build.
 *   2. A tier check in `SourcesBlock.astro` -- a page resting entirely on
 *      medium-tier sources fails the build.
 *
 * Do not relax either one to get a build passing. A page that cannot satisfy them
 * is not ready to publish; that is the whole point.
 */

const SOURCE_TIERS = [
  'definitive',
  'high',
  'medium-high',
  'medium',
  'medium-low',
  'low',
] as const;

const source = z.object({
  /** Stable short id, e.g. "pw-review". Matches the ledger. */
  key: z.string().min(1),
  title: z.string().min(1),
  publisher: z.string().min(1),
  /**
   * Optional, because the highest tier has no link. "The books themselves" is
   * `definitive` in the protocol's own source table and cannot be a URL --
   * requiring one would have forced primary text to masquerade as a web source.
   */
  url: z.string().url().optional(),
  tier: z.enum(SOURCE_TIERS),
  accessed: z.coerce.date(),
});

/**
 * Built as a function of Astro's `image()` helper so banner artwork goes through
 * the build pipeline rather than being served untouched from /public.
 *
 * That matters here: the banners arrive as 0.5-1MB JPEGs from an image model.
 * Through the pipeline Astro converts them to WebP, emits a responsive srcset so
 * phones do not fetch a 2048px file, hashes the filename for long-term caching,
 * and supplies width/height so the card does not shift as it loads. None of that
 * happens to a file dropped in /public.
 *
 * The practical upshot: drop in the raw JPEG, change nothing else.
 */
const factualSchema = (image: ImageFn) => z.object({
  title: z.string().min(1),
  /** Meta description. Length bounds match the style guide. */
  description: z.string().min(50).max(160),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),

  spoilerLevel: z.enum(['none', 'book1', 'book2', 'book3']),

  /** Two-source rule, enforced. See the note above before touching this. */
  sources: z.array(source).min(2),

  /** Ledger entry ids (c-001, ...) this page relies on. */
  claimKeys: z.array(z.string()).min(1),

  /** Open uncertain-facts ids this page still has gaps for. */
  pendingItems: z.array(z.string()).default([]),

  draftStatus: z.enum(['needs-review', 'verified']).default('needs-review'),

  /** Analysis pages argue a position; the fact/opinion line must be visible. */
  isInterpretation: z.boolean().default(false),

  /** Stub pages render a placeholder instead of demanding real content. */
  isStub: z.boolean().default(false),

  /**
   * Named author. Omit where the page has no single author.
   * See docs/06-style-guide.md on when a byline is honest.
   */
  author: z.string().optional(),

});

/*
 * Banner artwork is deliberately NOT a schema field.
 *
 * An image referenced through a content collection gets copied into dist/ at
 * full size as well as being processed, whether or not anything links to it --
 * four banners meant 2.5MB of files no visitor ever downloads. Resolving them
 * by glob inside CardBanner instead emits only the WebP variants.
 *
 * It also removes a manual step: name the file after the page slug and it
 * attaches itself. See src/assets/banners/README.md.
 */

const characterSchema = (image: ImageFn) =>
  factualSchema(image).extend({
    /**
     * Which section of /characters this belongs to.
     *   students — the six candidates
     *   society  — the Alexandrian Society itself
     *   side     — everyone else
     */
    group: z.enum(['students', 'society', 'side']).default('students'),
    /** Name exactly as verified in the ledger. Do not re-derive. */
    characterName: z.string().min(1),
    /** One-line framing -- what the character is for in the story. */
    role: z.string().min(1),
    /** Per-character accent for the placeholder art. */
    accent: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    /** Real portrait artwork, when it exists. Undefined renders the placeholder. */
    art: image().optional(),
  });

const collection = (dir: string, schemaFor: SchemaFor = factualSchema) =>
  defineCollection({
    // README.md in each content directory is documentation for whoever opens the
    // folder, not a page. Excluded explicitly so it is not parsed as content and
    // rejected by the schema.
    loader: glob({
      pattern: ['**/*.md', '!**/README.md'],
      base: `./src/content/${dir}`,
    }),
    schema: ({ image }) => schemaFor(image),
  });

export const collections = {
  analysis: collection('analysis'),
  compared: collection('compared'),
  guides: collection('guides'),
  characters: collection('characters', characterSchema),
  plot: collection('plot'),
  // Scaffolded but empty on purpose -- /news/adaptation was cut from Tier 1
  // because the adaptation is currently unreportable. See the content plan.
  news: collection('news'),
};
