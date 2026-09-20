# Card banner images

**Name the file after the page slug and drop it here. That is the whole step.**

    src/assets/banners/the-elimination-mechanic.jpg
      -> shows on the card for /analysis/the-elimination-mechanic/

No frontmatter, no code change. Any format sharp reads — JPEG straight from the
image model is fine. Absent, the generated hexagon placeholder draws instead, so
covering only some pages is fine.

## Do not pre-convert or pre-shrink

The build converts to WebP, generates a responsive srcset, hashes the filename
for permanent caching, and supplies width and height so the card does not shift
while loading. It has more to work with from the original.

Measured: four banners totalling 2.5MB of source JPEG produced **202KB** of
served WebP across all sizes. A phone fetches roughly 6–13KB per card.

## Why here and not public/, and why not a frontmatter field

`public/` serves a file exactly as dropped — no conversion, no resizing.

A frontmatter field routed through the content schema works, but an image
referenced that way is **also copied into `dist/` at full size**, even when
nothing links to it. Four banners meant 2.5MB of dead files in every deploy.
Resolving them by glob in `CardBanner.astro` emits only the WebP variants.

## What to ask the generator for

- **4:1 landscape**, around 2048x512. Most models compose badly at that ratio —
  ask for 16:9 and crop the middle band rather than squashing.
- **No text in the image.** Headings sit below it, and baked-in lettering cannot
  be translated, resized, or read by a screen reader.
- **Low contrast.** These sit beside body copy; a busy banner fights it.
- **Nothing that depends on counting.** Image models are unreliable at exact
  quantities, so avoid "six of something" compositions.

## Rules that are not stylistic

See `docs/05-legal-and-placeholders.md`. Nothing reproducing or imitating the
book covers or the publisher's design language, no real people's likenesses
(including any adaptation's cast), and no prompting in the style of a named
living artist.
